const Scoreboard = ({ score }) => {
  return (
    <div className="flex justify-between mb-6 text-lg font-semibold">
      <p>👤 You: {score.user}</p>
      <p>💻 Computer: {score.computer}</p>
    </div>
  );
};

export default Scoreboard;
