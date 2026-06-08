const renderChessboard = () => {
  const ranks = [8, 7, 6, 5, 4, 3, 2, 1];
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

  const generateRow = (rankIdx, rankNumber) => {
    const squares = [];
    for (let fileIdx = 0; fileIdx < 8; fileIdx++) {
      const isWhite = (rankIdx + fileIdx) % 2 === 0;
      const cellClass = isWhite ? "white" : "black";
      squares.push(
        <div key={`${rankNumber}-${files[fileIdx]}`} className={`square ${cellClass}`} />
      );
    }
    return <div className="board-row">{squares}</div>;
  };

  const boardRows = [];
  for (let i = 0; i < ranks.length; i++) {
    boardRows.push(generateRow(i, ranks[i]));
  }

  const renderRankNotation = () => {
    return (
      <div className="ranks-column">
        {ranks.map(rank => (
          <div key={rank} className="rank-number">{rank}</div>
        ))}
      </div>
    );
  };

  const renderFileNotation = () => {
    return (
      <div className="files-row">
        {files.map(file => (
          <div key={file} className="file-letter">{file}</div>
        ))}
      </div>
    );
  };

  return (
    <div className="chess-wrapper">
      <div className="board-with-ranks">
        {renderRankNotation()}
        <div className="chessboard">
          {boardRows}
        </div>
      </div>
      {renderFileNotation()}
    </div>
  );
};

const Chessboard = () => {
  return (
    <div className="chess-container">
      {renderChessboard()}
    </div>
  );
};

export default Chessboard;