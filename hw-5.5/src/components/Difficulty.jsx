const Difficulty = ({ level }) => {
  const levels = ['easy', 'medium', 'hard'];
  const current = levels[level === 0 ? 0 : level === 1 ? 1 : 2];

  return (
    <div className="difficulty-container">
      {levels.map((lvl) => (
        <div
          key={lvl}
          className={`difficulty-level ${lvl} ${lvl === current ? 'active' : 'inactive'}`}
        >
          {lvl.charAt(0).toUpperCase() + lvl.slice(1)}
        </div>
      ))}
    </div>
  );
};

export default Difficulty;