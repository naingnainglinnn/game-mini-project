import { FaRegHandRock } from "react-icons/fa";
import { FaRegHandPaper } from "react-icons/fa";
import { FaRegHandScissors } from "react-icons/fa";

const icons = [
  { name: "rock", icon: <FaRegHandRock size={34} /> },
  { name: "paper", icon: <FaRegHandPaper size={34} /> },
  { name: "scissors", icon: <FaRegHandScissors size={34} /> },
];

const computer = ({ playGame }) => {
  return (
    <div className="flex justify-around my-8">
      <div className="flex gap-x-5">
        {icons.map((item) => (
          <div
            key={item.name}
            onClick={() => playGame(item.name)}
            className="border border-gray-500 rounded-md  h-12 w-24 hover:bg-gray-200 shadow-lg active:scale-95 transition ease-in flex items-center justify-center mb-4 cursor-pointer"
          >
            {item.icon}
          </div>
        ))}
      </div>
      {/* <div
        onClick={() => playGame("rock")}
        className="border border-blue-500 rounded-md  h-12 w-24 hover:bg-blue-200 shadow-lg active:scale-95 transition ease-in flex items-center justify-center"
      >
        <FaRegHandRock size={34} />
      </div>
      <div className="border border-yellow-500 rounded-md  h-12 w-24 hover:bg-yellow-200 shadow-lg active:scale-95 transition ease-in flex items-center justify-center">
        <FaRegHandPaper size={34} onClick={() => playGame("paper")} />
      </div>
      <div className="border border-red-500 rounded-md  h-12 w-24 hover:bg-red-200 shadow-lg active:scale-95 transition ease-in flex items-center justify-center">
        <FaRegHandScissors size={34} onClick={() => playGame("scissors")} />
      </div> */}
    </div>
  );
};

export default computer;
