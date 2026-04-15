import { useState, useEffect, useRef } from "react";
import type { BattleState, Pokemon } from "../data/types";
import { initBattle, executeTurn, getOpponentMove } from "../engine/battleEngine";
import { PokemonInfo } from "../components/PokemonInfo";
import { MoveButton } from "../components/MoveButton";
import { BattleLog } from "../components/BattleLog";

interface BattleArenaProps {
  playerPokemon: Pokemon;
  opponentPokemon: Pokemon;
  onReset: () => void;
}

export function BattleArena({ playerPokemon, opponentPokemon, onReset }: BattleArenaProps) {
  const [state, setState] = useState<BattleState>(() =>
    initBattle(playerPokemon, opponentPokemon)
  );
  const [isAnimating, setIsAnimating] = useState(false);
  const [playerShaking, setPlayerShaking] = useState(false);
  const [opponentShaking, setOpponentShaking] = useState(false);
  const [lastPlayerHp, setLastPlayerHp] = useState(state.playerPokemon.currentHp);
  const [lastOpponentHp, setLastOpponentHp] = useState(state.opponentPokemon.currentHp);

  function handleMove(moveIndex: number) {
    if (isAnimating || state.phase !== "select_move") return;

    setIsAnimating(true);
    const opponentMoveIdx = getOpponentMove(state.opponentPokemon);
    const prevPlayerHp = state.playerPokemon.currentHp;
    const prevOpponentHp = state.opponentPokemon.currentHp;

    setTimeout(() => {
      const newState = executeTurn(state, moveIndex, opponentMoveIdx);
      setState(newState);

      if (newState.opponentPokemon.currentHp < prevOpponentHp) {
        setOpponentShaking(true);
        setTimeout(() => setOpponentShaking(false), 600);
      }
      if (newState.playerPokemon.currentHp < prevPlayerHp) {
        setPlayerShaking(true);
        setTimeout(() => setPlayerShaking(false), 600);
      }

      setLastPlayerHp(newState.playerPokemon.currentHp);
      setLastOpponentHp(newState.opponentPokemon.currentHp);
      setIsAnimating(false);
    }, 400);
  }

  const isGameOver = state.phase === "game_over";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-bold text-primary">⚡ Pokemon Battle</span>
          <span className="text-xs text-muted-foreground">Turn {state.turn}</span>
          {state.weather !== "none" && (
            <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded-full border border-cyan-500/30">
              {state.weather === "sun" ? "☀️ Sunny" : state.weather === "rain" ? "🌧️ Rain" : state.weather === "sandstorm" ? "🌪️ Sandstorm" : "🌨️ Hail"}
            </span>
          )}
        </div>
        <button
          onClick={onReset}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-lg hover:bg-muted cursor-pointer"
          data-testid="back-to-select"
        >
          ← Back to Selection
        </button>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row gap-3 p-3 max-w-7xl mx-auto w-full">
        {/* Battle Field */}
        <div className="flex-1 flex flex-col gap-3">
          {/* Field */}
          <div className="battle-field rounded-2xl border border-border overflow-hidden relative" style={{ minHeight: 260 }}>
            {/* Opponent info top-left */}
            <div className="absolute top-3 left-3 z-10">
              <PokemonInfo pokemon={state.opponentPokemon} side="opponent" />
            </div>

            {/* Opponent sprite top-right */}
            <div className="absolute top-4 right-12 z-10 flex flex-col items-center">
              {state.opponentPokemon.spriteUrl && (
                <img
                  src={state.opponentPokemon.spriteUrl}
                  alt={state.opponentPokemon.name}
                  className={`w-28 h-28 object-contain
                    ${opponentShaking ? "sprite-shake" : "sprite-float"}
                    ${state.opponentPokemon.currentHp === 0 ? "opacity-20 grayscale" : ""}
                  `}
                  style={{ imageRendering: "pixelated" }}
                />
              )}
            </div>

            {/* Player sprite bottom-left */}
            <div className="absolute bottom-4 left-12 z-10 flex flex-col items-center">
              {state.playerPokemon.backSpriteUrl && (
                <img
                  src={state.playerPokemon.backSpriteUrl}
                  alt={state.playerPokemon.name}
                  className={`w-36 h-36 object-contain
                    ${playerShaking ? "sprite-shake" : "sprite-float"}
                    ${state.playerPokemon.currentHp === 0 ? "opacity-20 grayscale" : ""}
                  `}
                  style={{ imageRendering: "pixelated", animationDelay: "1.5s" }}
                />
              )}
            </div>

            {/* Player info bottom-right */}
            <div className="absolute bottom-3 right-3 z-10">
              <PokemonInfo pokemon={state.playerPokemon} side="player" />
            </div>
          </div>

          {/* Action Panel */}
          {isGameOver ? (
            <div className="bg-card/80 border border-border rounded-2xl p-6 text-center">
              <div className="text-2xl font-bold mb-2">
                {state.winner === "player" ? "🏆 You won!" : state.winner === "opponent" ? "💀 You lost!" : "🤝 Draw!"}
              </div>
              <div className="text-muted-foreground text-sm mb-4">
                Battle lasted {state.turn - 1} turn{state.turn !== 2 ? "s" : ""}
              </div>
              <button
                onClick={onReset}
                className="px-6 py-2.5 bg-primary text-primary-foreground rounded-xl font-semibold hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                data-testid="play-again-button"
              >
                Play Again
              </button>
            </div>
          ) : (
            <div className="bg-card/80 border border-border rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  What will {state.playerPokemon.name} do?
                </div>
                {isAnimating && (
                  <div className="text-xs text-muted-foreground animate-pulse">Battling...</div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {state.playerPokemon.currentMoves.map((move, i) => (
                  <MoveButton
                    key={move.id}
                    move={move}
                    index={i}
                    disabled={isAnimating || isGameOver}
                    onClick={() => handleMove(i)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Battle Log Sidebar */}
        <div className="lg:w-72 flex flex-col">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">
            Battle Log
          </div>
          <div className="flex-1" style={{ minHeight: 200, maxHeight: 460 }}>
            <BattleLog entries={state.log} />
          </div>
        </div>
      </div>
    </div>
  );
}
