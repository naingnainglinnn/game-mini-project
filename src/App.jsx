import { useState } from "react";
import { Scoreboard, Reset, Computer, Result } from "./components";

const choices = ["rock", "paper", "scissors"];

const App = () => {
  const [score, setScore] = useState({ user: 0, computer: 0 });
  const [_userChoice, setUserChoice] = useState("");
  const [_computerChoice, setComputerChoice] = useState("");
  const [_result, setResult] = useState("");

  const getResult = (user, computer) => {
    if (
      (user === "rock" && computer === "scissors") ||
      (user === "paper" && computer === "rock") ||
      (user === "scissors" && computer === "paper")
    ) {
      setScore((prev) => ({ ...prev, user: prev.user + 1 }));
      return "😋You Win!!";
    } else {
      setScore((prev) => ({ ...prev, computer: prev.computer + 1 }));
      return "🥲You lose..";
    }
  };

  const playGame = (choice) => {
    const computer = choices[Math.floor(Math.random() * choices.length)];
    setUserChoice(choice + "d");
    setComputerChoice(computer);
    setResult(getResult(choice, computer));
  };

  //reset function
  const resetGame = () => {
    setUserChoice("");
    setComputerChoice("");
    setResult("");
    setScore({ user: 0, computer: 0 });
  };

  return (
    <div className="bg-gray-100 shadow-2xl rounded-3xl p-8 w-full max-w-md mx-auto mt-10">
      <h1 className="text-2xl shadow-xl bg-blue-300 font-bold mb-8 rounded-lg text-center hover:bg-gray-100">
        Rock Paper Scissors
      </h1>

      <Scoreboard score={score} />

      <div className="flex flex-col justify-center w-full">
        <Computer playGame={playGame} />

        <Reset reset={resetGame} />
        <Result result={getResult} />
      </div>
    </div>
  );
};

export default App;
