export const Modal = ({ gameStatus }) => {
  return (
    <>
      {gameStatus === "draw" && (
        <p className="text-5xl font-bold text-yellow-400 text-shadow-lg text-shadow-yellow-900">
          It's a draw
        </p>
      )}
      {gameStatus !== "draw" && (
        <p className="text-5xl font-bold text-green-400 text-shadow-lg text-shadow-emerald-900 flex flex-col gap-5">
          The Winner is:
          <span
            className={`${gameStatus === "player1" && "text-red-400 text-shadow-lg text-shadow-red-900"} ${
              gameStatus === "player2" &&
              "text-blue-400 text-shadow-lg text-shadow-blue-900"
            } text-center`}
          >
            {gameStatus === "player1" && "Player 1"}
            {gameStatus === "player2" && "Player 2"}
          </span>
        </p>
      )}
    </>
  );
};
