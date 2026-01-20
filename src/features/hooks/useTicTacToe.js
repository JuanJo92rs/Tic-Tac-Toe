import React, { useState, useEffect } from "react";

const winCombinations = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
  [1, 4, 7],
  [2, 5, 8],
  [3, 6, 9],
  [1, 5, 9],
  [3, 5, 7],
];

export const useTicTacToe = () => {
  const [player, setPlayer] = useState(false);
  const [player1Choose, setPlayer1Choose] = useState([]);
  const [player2Choose, setPlayer2Choose] = useState([]);
  const [gameStatus, setGameStatus] = useState("playing");

  function handleClick(position, player) {
    if (player1Choose.includes(position) || player2Choose.includes(position))
      return;
    if (gameStatus !== "playing") return;

    if (player === false) {
      const newPosition = [...player1Choose, position];
      setPlayer1Choose(newPosition);
    } else {
      const newPosition = [...player2Choose, position];
      setPlayer2Choose(newPosition);
    }
    setPlayer((prev) => !prev);
  }

  useEffect(() => {
    const player1Wins = winCombinations.some((combination) =>
      combination.every((c) => player1Choose.includes(c)),
    );
    const player2Wins = winCombinations.some((combination) =>
      combination.every((c) => player2Choose.includes(c)),
    );

    if (player1Wins) {
      setGameStatus("player1");
    } else if (player2Wins) {
      setGameStatus("player2");
    } else if (player1Choose.length + player2Choose.length === 9) {
      setGameStatus("draw");
    }
  }, [player1Choose, player2Choose]);

  function playerPosition(position) {
    if (player1Choose.includes(position)) return "O";
    if (player2Choose.includes(position)) return "X";
    return null;
  }

  function handleReset() {
    setPlayer(false);
    setPlayer1Choose([]);
    setPlayer2Choose([]);
    setGameStatus("playing");
  }

  return {
    player,
    gameStatus,
    handleClick,
    handleReset,
    playerPosition,
    player1Choose,
    player2Choose,
  };
};
