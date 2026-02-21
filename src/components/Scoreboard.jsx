const Scoreboard = ({ score }) => {
  return (
    <div className="flex justify-between font-semibold mb-6">
      <p className="text-xl">You: {score.user}</p>
      <p className="text-xl text-red-500">Computer: {score.computer}</p>
    </div>
  );
};

export default Scoreboard;
