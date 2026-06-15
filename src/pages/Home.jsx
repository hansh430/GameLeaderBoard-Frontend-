import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import playerService from "../services/playerService";
function Home() {
  const [topPlayers, setTopPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTopPlayers();
  }, []);

  const loadTopPlayers = async () => {
    try {
      const data = await playerService.getLeaderboard();

      // Only keep top 3
      setTopPlayers(data.slice(0, 3));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      {/* Hero Section */}

      <div
        className="p-5 mb-5 rounded-4 text-white shadow"
        style={{
          background: "linear-gradient(135deg, #0d6efd, #6610f2)",
        }}
      >
        <div className="row align-items-center">
          <div className="col-lg-7">
            <h1 className="display-4 fw-bold">🎮 Game Leaderboard</h1>

            <p className="lead mt-3">
              Track player scores, compete for the top rank, and manage your
              gaming community with a modern React + .NET application.
            </p>

            <div className="mt-4">
              <Link to="/leaderboard" className="btn btn-warning btn-lg me-3">
                🏆 View Leaderboard
              </Link>

              <Link to="/login" className="btn btn-outline-light btn-lg">
                🚀 Get Started
              </Link>
            </div>
          </div>

          <div className="col-lg-5 text-center mt-4 mt-lg-0">
            <i
              className="bi bi-controller"
              style={{
                fontSize: "10rem",
                opacity: 0.85,
              }}
            ></i>
          </div>
        </div>
      </div>

      {/* Features */}

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card h-100 shadow border-0">
            <div className="card-body text-center">
              <i
                className="bi bi-trophy-fill text-warning"
                style={{ fontSize: "3rem" }}
              ></i>

              <h4 className="mt-3">Leaderboards</h4>

              <p className="text-muted">
                View the highest scoring players and compete for the top
                position.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow border-0">
            <div className="card-body text-center">
              <i
                className="bi bi-person-badge-fill text-primary"
                style={{ fontSize: "3rem" }}
              ></i>

              <h4 className="mt-3">User Authentication</h4>

              <p className="text-muted">
                Secure JWT-based login and role-based access using ASP.NET Core.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow border-0">
            <div className="card-body text-center">
              <i
                className="bi bi-speedometer2 text-success"
                style={{ fontSize: "3rem" }}
              ></i>

              <h4 className="mt-3">Admin Dashboard</h4>

              <p className="text-muted">
                Manage players, update scores, and monitor performance with an
                intuitive dashboard.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Players */}

      <div className="mt-5">
        <h2 className="text-center fw-bold mb-4">🏆 Top Players</h2>

        {loading ? (
          <div className="text-center">
            <div className="spinner-border text-primary"></div>
          </div>
        ) : (
          <div className="row">
            {topPlayers.map((player, index) => {
              const medal = index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉";

              const border =
                index === 0 ? "warning" : index === 1 ? "secondary" : "danger";

              return (
                <div className="col-md-4 mb-3" key={player.id}>
                  <div className={`card border-${border} shadow h-100`}>
                    <div className="card-body text-center">
                      <h1>{medal}</h1>

                      <h4 className="fw-bold">{player.userName}</h4>

                      <p className="text-muted">Score</p>

                      <h2 className="text-success">{player.score}</h2>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="text-center mt-4">
          <Link to="/leaderboard" className="btn btn-outline-primary btn-lg">
            View Full Leaderboard
          </Link>
        </div>
      </div>

      {/* Technologies */}

      <div className="card shadow border-0 mt-5">
        <div className="card-body">
          <h2 className="text-center mb-4">⚙️ Built With</h2>

          <div className="d-flex flex-wrap justify-content-center gap-3">
            <span className="badge bg-primary fs-6 p-3">React</span>

            <span className="badge bg-success fs-6 p-3">ASP.NET Core</span>

            <span className="badge bg-dark fs-6 p-3">JWT Authentication</span>

            <span className="badge bg-warning text-dark fs-6 p-3">
              Bootstrap 5
            </span>

            <span className="badge bg-info text-dark fs-6 p-3">SQLite</span>

            <span className="badge bg-danger fs-6 p-3">Axios</span>
          </div>
        </div>
      </div>

      {/* Call to Action */}

      <div className="text-center mt-5 mb-5">
        <h2 className="fw-bold">Ready to Join the Competition?</h2>

        <p className="text-muted">
          Register today and start climbing the leaderboard.
        </p>

        <Link to="/register" className="btn btn-success btn-lg">
          Create an Account
        </Link>
      </div>
    </div>
  );
}

export default Home;
