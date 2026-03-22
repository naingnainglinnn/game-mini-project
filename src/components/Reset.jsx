const Reset = ({ reset }) => {
  return (
    <button
      onClick={reset}
      className="bg-red-400 text-white px-4 py-2 rounded-lg hover:bg-red-500 transition"
    >
      Reset
    </button>
  );
};

export default Reset;
