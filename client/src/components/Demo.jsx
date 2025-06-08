import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getRandomCardForGame } from '../API/Api';

function DemoGame() {
  const navigate = useNavigate();

  const [initialCards, setInitialCards] = useState([]);
  const [currentCard, setCurrentCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [guess, setGuess] = useState('');
  const [result, setResult] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [canSubmit, setCanSubmit] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [timerActive, setTimerActive] = useState(false);

  const intervalRef = useRef(null);
  const timeoutExecutedRef = useRef(false);

  useEffect(() => {
    // Simulate 3 random initial cards
    Promise.all([
      getRandomCardForGame('demo', 'demo'),
      getRandomCardForGame('demo', 'demo'),
      getRandomCardForGame('demo', 'demo')
    ]).then(cards => {
      const sorted = cards.sort((a, b) => a.bad_luck_index - b.bad_luck_index);
      setInitialCards(sorted);
      setLoading(false);
    }).catch(() => {
      setLoading(false);
    });
  }, []);

  // Fetch the demo card immediately on mount
  useEffect(() => {
    fetchDemoCard();
    // eslint-disable-next-line
  }, []);

  const fetchDemoCard = async () => {
    if (gameOver) {
        navigate('/login/dashboard');
    }
    const card = await getRandomCardForGame('demo', 'demo');
    setCurrentCard(card);
    setGuess('');
    setResult(null);
    setTimeLeft(30);
    setTimerActive(true);
    setCanSubmit(true);
  };

  const handleGuessSubmit = () => {
    if (submitting || !canSubmit) return;
    setSubmitting(true);
    setTimerActive(false);
    setCanSubmit(false);

    const pos = parseInt(guess);
    const indices = initialCards.map(c => c.bad_luck_index);
    const correctIndex = indices.findIndex(i => currentCard.bad_luck_index < i);
    const correctPos = correctIndex === -1 ? indices.length : correctIndex;
    const wasCorrect = pos === correctPos;
    setResult(wasCorrect ? '✅ Correct!' : `❌ Wrong! Should be at position ${correctPos}`);
    setGameOver(true);
    setSubmitting(false);
  };

  useEffect(() => {
    if (!timerActive || !canSubmit || gameOver || !currentCard) return;

    if (intervalRef.current) clearInterval(intervalRef.current);
    timeoutExecutedRef.current = false;

    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          if (!timeoutExecutedRef.current) {
            timeoutExecutedRef.current = true;
            clearInterval(intervalRef.current);
            setTimerActive(false);
            setCanSubmit(false);
            setResult('⏱️ Time expired! You missed the card.');
            setGameOver(true);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(intervalRef.current);
      timeoutExecutedRef.current = false;
    };
  }, [timerActive, canSubmit, currentCard, gameOver]);

  if (loading) return <div className="text-center mt-10">Loading demo...</div>;

  return (
    <div className="p-6 text-center mt-16">
      <h1 className="text-2xl font-bold mb-4">Demo Game</h1>

      <div className="flex justify-center gap-4 mb-8">
        {initialCards.map((card, i) => (
          <div key={i} className="border p-4 w-48 shadow bg-white">
            <img src={card.image_url} alt={card.name} className="h-32 object-cover mb-2" />
            <div>{card.name}</div>
            <div className="text-sm text-gray-600">Index: {card.bad_luck_index}</div>
          </div>
        ))}
      </div>

      <button onClick={fetchDemoCard} disabled={gameOver} className="mb-4 bg-blue-500 text-white px-4 py-2 rounded">
        🎲 Play Demo Round
      </button>

      {currentCard && (
        <div>
          <div className="text-lg font-bold text-red-600 mb-2">Time Left: {timeLeft}s</div>
          <h2 className="text-xl font-semibold">New Situation</h2>
          <img src={currentCard.image_url} alt={currentCard.name} className="h-32 mx-auto my-2" />
          <div>{currentCard.name}</div>

          <input
            type="number"
            min="0"
            max={initialCards.length}
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            className="border p-2 mt-2"
            placeholder="Enter position (0 to 3)"
          />

          <button
            onClick={handleGuessSubmit}
            disabled={submitting || !canSubmit}
            className={`ml-2 px-3 py-1 rounded ${submitting || !canSubmit ? 'bg-gray-400' : 'bg-green-600 hover:bg-green-700'} text-white`}
          >
            Submit
          </button>
        </div>
      )}

      {result && (
        <div className={`text-3xl font-extrabold mt-6 p-4 rounded shadow-md ${
          result.includes('✅') ? 'text-green-700 bg-green-100 border border-green-400' :
          result.includes('❌') ? 'text-red-700 bg-red-100 border border-red-400' :
          'text-gray-700 bg-gray-100 border border-gray-400'
        }`}>
          {result}
        </div>
      )}
    </div>
  );
}

export default DemoGame;