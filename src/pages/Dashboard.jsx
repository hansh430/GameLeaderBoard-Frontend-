import { useContext, useEffect, useState } from "react";

import { AuthContext } from "../context/AuthContext";

import playerService from "../services/playerService";

import PlayerTable from "../components/PlayerTable";

function Dashboard() {
  const { user } = useContext(AuthContext);

  const [players, setPlayers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [username, setUsername] = useState("");

  const [score, setScore] = useState("");

  const [editingId, setEditingId] = useState(null);
  

  const loadPlayers = async () => {
    try {
      const data = await playerService.getAllPlayers();

      setPlayers(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlayers();
  }, []);

  const createPlayer = async (e) => {
    e.preventDefault();

    await playerService.createPlayer({
      userName: username,

      score: Number(score),
    });

    setUsername("");

    setScore("");

    loadPlayers();
  };

  const startEdit = (player) => {
    setEditingId(player.id);

    setUsername(player.userName);

    setScore(player.score);
  };

  const updatePlayer = async () => {
    await playerService.updatePlayer(
      editingId,

      {
        id: editingId,

        score: Number(score),
      },
    );

    setEditingId(null);

    setUsername("");

    setScore("");

    loadPlayers();
  };

  const deletePlayer = async (id) => {
    if (!window.confirm("Delete Player?")) return;

    await playerService.deletePlayer(id);

    loadPlayers();
  };

  return (
    <div className="container-fluid">
      {/* Header */}

      <div className="card shadow-sm border-0 mb-4 bg-primary text-white">
        <div className="card-body">
          <h2 className="fw-bold">Welcome, {user?.username} 👋</h2>

          <p className="mb-0">
            Logged in as
            <span className="badge bg-warning text-dark ms-2">
              {user?.role}
            </span>
          </p>
        </div>
      </div>

      {/* Statistics */}

      <div className="row mb-4">
        <div className="col-lg-4 mb-3">
          <div className="card shadow border-0">
            <div className="card-body text-center">
              <h6 className="text-muted">Total Players</h6>

              <h2 className="text-primary">{players.length}</h2>
            </div>
          </div>
        </div>

        <div className="col-lg-4 mb-3">
          <div className="card shadow border-0">
            <div className="card-body text-center">
              <h6 className="text-muted">Highest Score</h6>

              <h2 className="text-success">
                {players.length > 0
                  ? Math.max(...players.map((x) => x.score))
                  : 0}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-lg-4 mb-3">
          <div className="card shadow border-0">
            <div className="card-body text-center">
              <h6 className="text-muted">Your Role</h6>

              <h2 className="text-danger">{user?.role}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Section */}

      {user?.role === "Admin" && (
        <div className="card shadow border-0 mb-4">
          <div className="card-header bg-dark text-white">
            <h5 className="mb-0">
              {editingId ? "Update Player" : "Create New Player"}
            </h5>
          </div>

          <div className="card-body">
            <form onSubmit={createPlayer}>
              <div className="row">
                <div className="col-md-5">
                  <label className="form-label">Username</label>

                  <input
                    className="form-control"
                    disabled={editingId}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>

                <div className="col-md-5">
                  <label className="form-label">Score</label>

                  <input
                    type="number"
                    className="form-control"
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                  />
                </div>

                <div className="col-md-2 d-flex align-items-end">
                  {!editingId ? (
                    <button className="btn btn-success w-100">Create</button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary w-100"
                      onClick={updatePlayer}
                    >
                      Update
                    </button>
                  )}
                </div>
              </div>
            </form>

            {editingId && (
              <button
                className="btn btn-secondary mt-3"
                onClick={() => {
                  setEditingId(null);

                  setUsername("");

                  setScore("");
                }}
              >
                Cancel Editing
              </button>
            )}
          </div>
        </div>
      )}

      {/* Player Table */}

      <div className="card shadow border-0">
        <div className="card-header bg-secondary text-white d-flex justify-content-between">
          <h5 className="mb-0">Player List</h5>

          <span className="badge bg-light text-dark">
            {players.length} Records
          </span>
        </div>

        <div className="card-body">
          {loading ? (
            <div className="text-center p-5">
              <div className="spinner-border text-primary"></div>
            </div>
          ) : (
            <PlayerTable
              players={players}
              isAdmin={user?.role === "Admin"}
              onEdit={startEdit}
              onDelete={deletePlayer}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
