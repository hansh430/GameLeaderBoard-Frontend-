function PlayerTable({ players, isAdmin, onEdit, onDelete }) {
  return (
    <table className="table table-striped table-hover">
      <thead className="table-dark">
        <tr>
          <th>ID</th>

          <th>Username</th>

          <th>Score</th>

          {isAdmin && <th>Actions</th>}
        </tr>
      </thead>

      <tbody>
        {players.map((player) => (
          <tr key={player.id}>
            <td>{player.id}</td>

            <td>{player.userName}</td>

            <td>{player.score}</td>

            {isAdmin && (
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => onEdit(player)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => onDelete(player.id)}
                >
                  Delete
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default PlayerTable;
