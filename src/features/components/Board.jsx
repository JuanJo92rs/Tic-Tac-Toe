import React from "react";

export const Board = ({
  handleClick,
  playerPosition,
  player1Choose,
  player2Choose,
  positions,
  player,
}) => {
  return (
    <div className="grid grid-cols-3 grid-rows-3 border-3 border-emerald-500 w-2/5 h-3/5 shadow-2xl shadow-emerald-800 ">
      {positions.map((position) => (
        <div
          key={position}
          onClick={() => handleClick(position, player)}
          className="border-2 border-emerald-500 shadow-lg shadow-emerald-800 h-full w-full bg-slate-200 "
        >
          <p className="text-5xl font-bold m-0 leading-none w-full h-full flex justify-center items-center cursor-pointer">
            <span
              className={`${player1Choose.includes(position) && "text-red-500"} ${player2Choose.includes(position) && "text-blue-500"}`}
            >
              {playerPosition(position)}
            </span>
          </p>
        </div>
      ))}
    </div>
  );
};
