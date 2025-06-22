import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getRandomCardForGame } from '../API/Api';
import Button from 'react-bootstrap/Button';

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
    const num = parseInt(guess, 10);
    const isValidGuess = !isNaN(num) && num >= 0 && num <= initialCards.length;
    setCanSubmit(isValidGuess);
  }, [guess, initialCards]);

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

  const handleReturnHome = () => {
    navigate('/');
  };


  const fetchDemoCard = async () => {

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
    setResult(wasCorrect ? '✅ Correct!' : `❌ Wrong! `);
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
    <>
      {gameOver && (
        <div
          style={{
            backgroundImage: `url('/login_image.png')`,
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            minHeight: '140vh',
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center', 
              justifyContent: 'center',     
              minHeight: '100vh',           
            }}
          >
            {(result != '✅ Correct!') && (
              <div style={{ fontSize: '48px', fontWeight: 'bold', color: 'crimson' }}>
                {result}
              </div>
            )}
            {(result == '✅ Correct!') && (
              <div style={{ fontSize: '48px', fontWeight: 'bold', color: 'green' }}>
                {result}
              </div>
            )}
            <div
              style={{
                fontSize: '48px',
                fontWeight: 'bold',
                color: 'brown',
                backgroundColor: 'rgba(255, 255, 255, 0.5)',
                padding: '20px',
                borderRadius: '12px',
                textAlign: 'center',
              }}
            >
              Game Over! Please return to Home page
            </div>

            <Button
              variant="danger"
              onClick={handleReturnHome}
              style={{ marginTop: '20px', padding: '12px 24px', fontSize: '18px' }}
            >
              Return Home
            </Button>
          </div>
        </div>
      )}

      {!gameOver && (
        <div
          style={{
            backgroundImage: `url('/login_image.png')`,
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            minHeight: '140vh',
            width: '100%',
          }}
        >
          <div className="p-6 text-center max-w-4xl mx-auto">
            <table className="mx-auto mb-8">
              <thead>
                <tr>
                  {initialCards.map((card, i) => (
                    <th key={`th-${i}`} className="text-center px-4 text-sm text-gray-500">
                      Position {i}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  {initialCards.map((card, i) => (
                    <td key={`td-${i}`} className="align-top p-2">
                      <div className="border p-2 w-18 shadow bg-yellow-100 text-center">
                        <img
                          src={card.image_url}
                          alt={card.name}
                          style={{ height: '600px', objectFit: 'contain' }}
                          className="mx-auto mb-1"
                        />
                        <div style={{ fontSize: '28px', fontWeight: 'bold', color: 'beige' }}>
                          Bad Luck Index: {card.bad_luck_index}</div>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>

            {currentCard && (
              <div className="mb-6 text-center">
                <div style={{ fontSize: '28px', fontWeight: 'bold', color: 'beige' }}>
                  Time Left: {timeLeft}s
                </div>

                <div style={{ fontSize: '28px', fontWeight: 'bold', color: 'beige' }}>🆕 New Situation</div>
                <img
                  src={currentCard.image_url}
                  alt={currentCard.name}
                  style={{ height: '600px', objectFit: 'contain' }}
                  className="mx-auto mb-2"
                />
                <div></div>
                <input
                  type="number"
                  min="0"
                  max={initialCards.length}
                  value={guess}
                  onChange={(e) => {
                    const value = e.target.value;
                    setGuess(value);
                  }}
                  style={{
                    width: '300px',
                    height: '50px',
                    fontSize: '20px',
                    padding: '10px',
                    border: '1px solid #ccc',
                    borderRadius: '8px',
                  }}
                  placeholder={`Enter position (0 to ${initialCards.length})`}
                />
                <div>
                  <Button
                    onClick={handleGuessSubmit}
                    variant="success"
                    className="ml-2 px-4 py-2"
                    disabled={submitting || !canSubmit}
                  >
                    Submit
                  </Button>
                </div>
              </div>
            )}
            <div className="mb-6">
              <Button
                onClick={fetchDemoCard}
                disabled={gameOver}
                variant={gameOver ? 'secondary' : 'primary'}
                className="px-4 py-2"
              >
                🎲 Get New Card
              </Button>
            </div>

            {(result != 'Correct!') && (
              <div style={{ fontSize: '48px', fontWeight: 'bold', color: 'crimson' }}>
                {result}
              </div>
            )}
            {(result == 'Correct!') && (
              <div style={{ fontSize: '48px', fontWeight: 'bold', color: 'green' }}>
                {result}
              </div>
            )}
          </div>
        </div>

      )}
    </>
  );
}

export default DemoGame;