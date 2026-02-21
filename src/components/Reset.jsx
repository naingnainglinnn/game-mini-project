const Reset = ({ reset }) => {
  return (
    <button
      className="font-bold mt-4 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl shadow-lg active:scale-95 transition ease-in"
      onClick={reset}
    >
      restart
    </button>
  );
};

export default Reset;
