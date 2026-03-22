// import { useState } from "react";
// import { Scoreboard, Reset, Computer, Result } from "./components";

// const choices = ["rock", "paper", "scissors"];

// const App = () => {
//   const [score, setScore] = useState({ user: 0, computer: 0 });
//   const [_userChoice, setUserChoice] = useState("");
//   const [_computerChoice, setComputerChoice] = useState("");
//   const [_result, setResult] = useState("");

//   const getResult = (user, computer) => {
//     if (
//       (user === "rock" && computer === "scissors") ||
//       (user === "paper" && computer === "rock") ||
//       (user === "scissors" && computer === "paper")
//     ) {
//       setScore((prev) => ({ ...prev, user: prev.user + 1 }));
//       return "😋You Win!!";
//     } else {
//       setScore((prev) => ({ ...prev, computer: prev.computer + 1 }));
//       return "🥲You lose..";
//     }
//   };

//   const playGame = (choice) => {
//     const computer = choices[Math.floor(Math.random() * choices.length)];
//     setUserChoice(choice + "d");
//     setComputerChoice(computer);
//     setResult(getResult(choice, computer));
//   };

//   //reset function
//   const resetGame = () => {
//     setUserChoice("");
//     setComputerChoice("");
//     setResult("");
//     setScore({ user: 0, computer: 0 });
//   };

//   return (
//     <div className="bg-gray-100 shadow-2xl rounded-3xl p-8 w-full max-w-md mx-auto mt-10">
//       <h1 className="text-2xl shadow-xl bg-blue-300 font-bold mb-8 rounded-lg text-center hover:bg-gray-100">
//         Rock Paper Scissors
//       </h1>

//       <Scoreboard score={score} />

//       <div className="flex flex-col justify-center w-full">
//         <Computer playGame={playGame} />

//         <Reset reset={resetGame} />
//         <Result result={getResult} />
//       </div>
//     </div>
//   );
// };

// export default App;


import { useState } from "react";
import { Scoreboard, Reset, Computer, Result } from "./components";

const choices = ["rock", "paper", "scissors"];

const App = () => {
  const [score, setScore] = useState({ user: 0, computer: 0 });
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("");

  // 🎯 result logic (clean + complete)
  const getResult = (user, computer) => {
    if (user === computer) return "😐 Draw";

    const win =
      (user === "rock" && computer === "scissors") ||
      (user === "paper" && computer === "rock") ||
      (user === "scissors" && computer === "paper");

    if (win) {
      setScore((prev) => ({ ...prev, user: prev.user + 1 }));
      return "😋 You Win!";
    } else {
      setScore((prev) => ({ ...prev, computer: prev.computer + 1 }));
      return "🥲 You Lose!";
    }
  };

  // 🎮 play game
  const playGame = (choice) => {
    const randomChoice =
      choices[Math.floor(Math.random() * choices.length)];

    setUserChoice(choice);
    setComputerChoice(randomChoice);

    const gameResult = getResult(choice, randomChoice);
    setResult(gameResult);
  };

  // 🔄 reset game
  const resetGame = () => {
    setScore({ user: 0, computer: 0 });
    setUserChoice(null);
    setComputerChoice(null);
    setResult("");
  };

  return (
    <div className="bg-gray-100 shadow-2xl rounded-3xl p-8 w-full max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Rock Paper Scissors
      </h1>

      <Scoreboard score={score} />

      <div className="flex flex-col items-center gap-6 mt-6">
        <Computer playGame={playGame} />

        {/* 👇 Show choices */}
        {userChoice && computerChoice && (
          <div className="text-center text-sm text-gray-600">
            You: <b>{userChoice}</b> vs Computer:{" "}
            <b>{computerChoice}</b>
          </div>
        )}

        <Result result={result} />

        <Reset reset={resetGame} />
      </div>
    </div>
  );
};

export default App;