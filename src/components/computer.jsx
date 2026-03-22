import {
  FaRegHandRock,
  FaRegHandPaper,
  FaRegHandScissors,
} from "react-icons/fa";

const icons = [
  { name: "rock", icon: <FaRegHandRock size={30} /> },
  { name: "paper", icon: <FaRegHandPaper size={30} /> },
  { name: "scissors", icon: <FaRegHandScissors size={30} /> },
];

const Computer = ({ playGame }) => {
  return (
    <div className="flex gap-4">
      {icons.map((item) => (
        <div
          key={item.name}
          onClick={() => playGame(item.name)}
          className="p-4 border rounded-lg cursor-pointer hover:bg-gray-200 active:scale-95 transition"
        >
          {item.icon}
        </div>
      ))}
    </div>
  );
};

export default Computer;
{
  /* <div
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
      </div> */
}
