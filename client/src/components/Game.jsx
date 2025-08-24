import React, { useEffect, useState, useRef } from 'react';
import Button from 'react-bootstrap/Button';
import { useNavigate } from 'react-router-dom';
import { 
  getRandomCardForGame, 
  insertGameCard,
  updateGameStatus,
  getSortedCardsForGame,
  getGameProgress
} from '../API/Api';

function Game({ user, gameId }) {
  const navigate = useNavigate();

  const [initialCards, setInitialCards] = useState([]);
  const [currentCard, setCurrentCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [guess, setGuess] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [round, setRound] = useState(1);
  const [correct, setCorrect] = useState(0);
  const [failures, setFailures] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [canSubmit, setCanSubmit] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [timerActive, setTimerActive] = useState(false);


  /* 
   useRef() is a React Hook that:
	•	Creates a mutable object (.current) that does NOT cause a re-render when changed.
	•	The value persists across re-renders of the component.
  */
  const intervalRef = useRef(null);
  const timeoutExecutedRef = useRef(false);


  useEffect(() => {
    const num = parseInt(guess, 10);
    const isValidGuess = !isNaN(num) && num >= 0 && num <= initialCards.length;
    setCanSubmit(isValidGuess);
  }, [guess, initialCards]);
  

  useEffect(() => {
    async function initGame() {
      try {
         const { initialCards, correct, failures } = await getGameProgress(user.id, gameId);
        
        setInitialCards(initialCards);
        setCorrect(correct);
        setFailures(failures);

        // restore guess/timer if needed
      } catch (err) {
        setError("Failed to resume game.");
      } finally {
        setLoading(false);
      }
    }
    if (user?.id && gameId) initGame();
  }, [user, gameId]);; 

  useEffect(() => {
    if (gameOver) {
      navigate(`/login/dashboard/game/${gameId}/summary`);
    }
  }, [gameOver, gameId, navigate]);

  const fetchNewCard = async () => {
    if (!gameOver) {
      try {
        const card = await getRandomCardForGame(user.id, gameId);
        setCurrentCard(card);
        setResult(null);
        setGuess('');
        setTimeLeft(30);
        setTimerActive(true);
      } catch (err) {
        setError("Failed to fetch new card.");
      }
    }
  };

  useEffect(() => {
    const checkGameOver = async () => {
      try {
        if (correct >= 3) {
          await updateGameStatus(user.id, gameId, 'won');
          setGameOver(true);
        } else if (failures >= 3) {
          await updateGameStatus(user.id, gameId, 'lost');
          setGameOver(true);
        }
      } catch (err) {
        console.error('Failed to update game status:', err);
      }
    };
    if (!gameOver) {
      checkGameOver();
    }
  }, [correct, failures]);

  const handleSubmitGuess = async () => {
    if (submitting || !canSubmit) return;
    setTimerActive(false);
    setSubmitting(true);
    setCanSubmit(false);

    const position = parseInt(guess);
    const sortedIndices = [...initialCards.map(c => c.bad_luck_index)].sort((a, b) => a - b);
    let correctPos = sortedIndices.length;
    for (let i = 0; i < sortedIndices.length; i++) {
      if (currentCard.bad_luck_index < sortedIndices[i]) {
        correctPos = i;
        break;
      }
    }

    const wasCorrect = position === correctPos;
    setResult(wasCorrect ? 'Correct!' : `Wrong! `);

    try {
      await insertGameCard(user.id, gameId, currentCard.id, {
        type: wasCorrect ? 'won' : 'lost',
        round,
        card_index: currentCard.bad_luck_index});

      if (wasCorrect) {
        const updatedCards = [...initialCards, currentCard].sort((a, b) => a.bad_luck_index - b.bad_luck_index);
        setCorrect(prev => prev + 1);
        setInitialCards(updatedCards);
      } else {
        setFailures(prev => prev + 1);
      }

      setRound(prev => prev + 1);
    } catch (err) {
      console.error('Failed to insert game card:', err);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (!timerActive  || gameOver || !currentCard) return;
    if (intervalRef.current) clearInterval(intervalRef.current);

    timeoutExecutedRef.current = false; //Prevents multiple timers from stacking when the useEffect runs again.
    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          if (!timeoutExecutedRef.current) {
            timeoutExecutedRef.current = true;
            clearInterval(intervalRef.current);
            intervalRef.current = null;
            setTimerActive(false);
            setCanSubmit(false);
            setResult('⏱️ Time expired! You missed the card.');
            insertGameCard(user.id, gameId, currentCard.id, {
              type: 'lost',
              round,
            }).then(() => {
              setFailures(f => f + 1);
              setRound(r => r + 1);
            }).catch(console.error);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      timeoutExecutedRef.current = false;
    };
  }, [timerActive, currentCard, gameOver]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (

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
            onClick={handleSubmitGuess}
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
        onClick={fetchNewCard}
        disabled={gameOver}
        variant={gameOver ? 'secondary' : 'primary'}
        className="px-4 py-2"
      >
        🎲 Get New Card
      </Button>
      </div>

      <div style={{ fontSize: '34px', fontWeight: 'bold', color: 'beige' }}>
        ✅ Won: {correct} / 3 | ❌ Missed: {failures} / 3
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
  );
}

export default Game;
