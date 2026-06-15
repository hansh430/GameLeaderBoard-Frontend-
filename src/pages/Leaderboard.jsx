import { useEffect, useState } from "react";
import playerService from "../services/playerService";

function Leaderboard() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    try {
      const data = await playerService.getLeaderboard();
      setPlayers(data);
    } catch (error) {
      console.error("Failed to load leaderboard", error);
    } finally {
      setLoading(false);
    }
  };

  const getRankBadge = (index) => {
    switch (index) {
      case 0:
        return <span className="badge bg-warning text-dark">🥇 1st</span>;
      case 1:
        return <span className="badge bg-secondary">🥈 2nd</span>;
      case 2:
        return <span className="badge bg-danger">🥉 3rd</span>;
      default:
        return <span className="badge bg-primary">{index + 1}</span>;
    }
  };

  return (
    <div className="container-fluid">
      {/* Header */}

      <div className="card border-0 shadow mb-4 bg-dark text-white">
        <div className="card-body text-center py-5">
          <h1 className="fw-bold">🏆 Global Leaderboard</h1>

          <p className="mb-0 fs-5">Top Players Ranked By Score</p>
        </div>
      </div>

      {/* Statistics */}

      <div className="row mb-4">
        <div className="col-md-6 mb-3">
          <div className="card shadow border-0">
            <div className="card-body text-center">
              <h6 className="text-muted">Total Players</h6>

              <h2 className="text-primary">{players.length}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <div className="card shadow border-0">
            <div className="card-body text-center">
              <h6 className="text-muted">Highest Score</h6>

              <h2 className="text-success">
                {players.length > 0
                  ? Math.max(...players.map((p) => p.score))
                  : 0}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}

      <div className="card shadow border-0">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Leaderboard Rankings</h4>
        </div>

        <div className="card-body">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary"></div>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>Rank</th>

                    <th>Player</th>

                    <th>Score</th>
                  </tr>
                </thead>

                <tbody>
                  {players.map((player, index) => (
                    <tr key={player.id}>
                      <td>{getRankBadge(index)}</td>

                      <td className="fw-semibold">{player.userName}</td>

                      <td>
                        <span className="badge bg-success fs-6">
                          {player.score}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;
