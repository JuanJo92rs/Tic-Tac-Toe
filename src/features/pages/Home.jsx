import React from "react";
import { Modal } from "../components/Modal";
import { useTicTacToe } from "../hooks/useTicTacToe";
import { Board } from "../components/Board";

export const Home = () => {
  const {
    player,
    gameStatus,
    handleClick,
    handleReset,
    playerPosition,
    player1Choose,
    player2Choose,
  } = useTicTacToe();
  const positions = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (
    <div className="h-full w-full flex flex-col justify-center items-center bg-slate-900 ">
      <div
        className={`${gameStatus !== "playing" ? "opacity-100" : "opacity-0 pointer-events-none"} border-2 border-emerald-600 shadow-2xl shadow-emerald-800 rounded-2xl transition-opacity duration-500 w-150 h-100 flex flex-col gap-5 justify-center items-center bg-slate-900 z-1000 absolute text-black`}
      >
        {gameStatus !== "playing" && (
          <>
            <Modal gameStatus={gameStatus} />

            <button
              onClick={handleReset}
              className="text-white font-bold mt-5 hover:scale-110 cursor-pointer transition-transform duration-300"
            >
              new game{" "}
            </button>
          </>
        )}
      </div>

      <h1 className="text-4xl font-extrabold text-white text-shadow-lg text-shadow-slate-400 mb-4">
        TIC-TAC-TOE
      </h1>
      <div className="min-h-14">
        {gameStatus === "playing" && player === false && (
          <h2 className="text-2xl text-red-500 font-extrabold">
            Turn: Player 1
          </h2>
        )}

        {gameStatus === "playing" && player === true && (
          <h2 className="text-2xl text-blue-500 font-extrabold">
            Turn: Player 2
          </h2>
        )}
      </div>
      <Board
        handleClick={handleClick}
        playerPosition={playerPosition}
        player1Choose={player1Choose}
        player2Choose={player2Choose}
        positions={positions}
        player={player}
      />
    </div>
  );
};
