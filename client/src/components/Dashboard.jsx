import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserHistory, createGame } from '../API/Api';

function Dashboard(props) {
  const { user, setUser, setGameId } = props;
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const result = await getUserHistory(user.id);
        setHistory(result);
      } catch (err) {
        console.error(err);
        setError('Failed to load game history');
      }
    }

    if (user?.id) fetchHistory();
  }, [user]);

  const handleStartGame = async () => {
    try {
      const result = await createGame(user.id);
      setGameId(result.gameId);
      navigate('/login/dashboard/game');
    } catch (err) {
      console.error(err);
      setError('Failed to start a new game');
    }
  };

  const handleLogout = () => {
    setUser(null);
    navigate('/login');
  };

  if (!user) {
    return (
      <div className="text-center mt-10">
        <p className="text-lg font-medium text-gray-700">
          You must be logged in to view the dashboard.
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundImage: `url('/login_image.png')`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        minHeight: '100vh',
        width: '100%',
      }}
    >
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-center text-gray-800">
        Welcome, {user.username}!
      </h1>

      {/* Center the Start New Game button */}
      <div className="flex justify-center items-center h-screen">
    
        <button
          onClick={handleStartGame}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-lg font-medium px-6 py-3 rounded-full shadow-md transition-all duration-200"
        >
          🎮 Start New Game
        </button>
      </div>

      <h2 className="text-2xl font-semibold mb-4 text-center text-gray-700">
        📜 Your Game History
      </h2>

      {error && (
        <p className="text-red-600 text-center mb-4">{error}</p>
      )}

      {history.length === 0 ? (
        <p className="text-center text-gray-600">
          No game history found.
        </p>
      ) : (
        <ul className="space-y-4">
          {history.map((game, index) => (
            <li
              key={index}
              className="border border-gray-300 rounded-lg p-4 shadow-sm bg-white"
            >
              <p className="text-lg font-bold text-gray-800">
                Game #{game.gameId}
              </p>
              <p className="text-gray-600">
                Status: <span className="font-medium">{game.status}</span>
              </p>
              <p className="text-gray-600">
                Total Cards: <span className="font-medium">{game.totalCards}</span>
              </p>

              <div className="mt-2">
                <p className="font-semibold text-gray-700">Cards:</p>
                <ul className="list-disc list-inside text-gray-600">
                  {game.cards.map((card, idx) => (
                    <li key={idx}>
                      {card.cardName} (Round {card.round ?? 'N/A'}) - {card.cardType}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
        
      )}

    
    </div>
  </div>
  );
}

export default Dashboard;