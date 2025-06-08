import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getResultForGame, getGameCards } from '../API/Api';

function Summary(props) {
  const navigate = useNavigate();
  const [gameResult, setGameResult] = useState(null);
  const [cards, setCards] = useState([]);
  const [error, setError] = useState(null);

  const user = props.user;
  const gameId = props.gameId;

  useEffect(() => {
    async function fetchSummaryData() {
      try {
        const result = await getResultForGame(user.id, gameId);
        setGameResult(result);

        const playerCards = await getGameCards(user.id, gameId);
        setCards(playerCards);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch game summary");
      }
    }

    if (user?.id && gameId) {
      fetchSummaryData();
    }
  }, [user, gameId]);

  const handleStartNewRound = () => {
    navigate(`/login/dashboard`);
  };

  if (error) {
    return <div className="text-red-500 text-center mt-10">{error}</div>;
  }

  if (!gameResult) {
    return <div className="text-center mt-10">Loading summary...</div>;
  }

  return (
    <div className="min-h-screen flex items-start pt-24">
      <div className="p-14 text-center max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Game Summary</h1>

      <div
          className={`mb-10 py-6 px-8 rounded-xl shadow-lg text-white text-3xl font-bold inline-block ${
            gameResult === 'won' ? 'bg-green-500 animate-pulse' : 'bg-red-500 animate-bounce'
          }`}
        >
          {gameResult === 'won' ? '🎉 Congratulations! You Won the Game!' : '😢 Sorry! You Lost the Game.'}
        </div>

      <h2 className="text-2xl font-semibold mb-4">Your Cards</h2>

      {cards.length === 0 ? (
        <p className="text-gray-500 mb-6">No cards found in this game.</p>
      ) : (
        <table className="table-auto mx-auto border-collapse">
          <thead>
            <tr>
              {cards.map((_, i) => (
                <th key={`th-${i}`} className="px-4 text-sm text-gray-500">
                  Card {i + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
          <tr>
            {cards.map((card, i) => {
            let style = {
              bg: 'bg-gray-100',
              border: 'border-gray-400',
              text: 'text-gray-600',
              label: '🟤 Starter'
            }; // Default fallback style

            if (card.type === 'won') {
              style = {
                bg: 'bg-green-100',
                border: 'border-green-500',
                text: 'text-green-700',
                label: '✅ Won'
              };
            } else if (card.type === 'lost') {
              style = {
                bg: 'bg-red-100',
                border: 'border-red-500',
                text: 'text-red-700',
                label: '❌ Missed'
              };
            }

            return (
              <td key={`td-${i}`} className="align-top p-2">
                <div className={`border p-2 w-44 shadow text-center rounded ${style.bg} ${style.border}`}>
                  <img
                    src={card.image_url}
                    alt={card.name}
                    style={{ height: '350px', objectFit: 'contain' }}
                    className="mx-auto mb-2"
                  />
                  <div className="text-sm font-medium">{card.name}</div>
                  <div className="text-xs text-gray-500">Bad Luck Index: {card.bad_luck_index}</div>
                  <div className={`text-xs font-semibold mt-1 ${style.text}`}>
                    {style.label}
                  </div>
                </div>
              </td>
            );
            })}
          </tr>
          </tbody>
        </table>
      )}
      
      <button
        onClick={handleStartNewRound}
        className="mt-8 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded shadow"
      >
        🔁 Back to Dashboard
      </button>
      </div>
    </div>
  );
}

export default Summary;