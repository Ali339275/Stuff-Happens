import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getResultForGame, getGameCards, getGameCardsSummary } from '../API/Api';
import { Row, Col, Button, Card } from 'react-bootstrap';
import { createGame } from '../API/Api';


function Summary(props) {
  const navigate = useNavigate();
  const [gameResult, setGameResult] = useState(null);
  const [cards, setCards] = useState([]);
  const [error, setError] = useState(null);

  const user = props.user;
  const gameId = props.gameId;
  const setGameId = props.setGameId;

  useEffect(() => {
    async function fetchSummaryData() {
      try {
        const result = await getResultForGame(user.id, gameId);
        setGameResult(result);

        const playerCards = await getGameCardsSummary(user.id, gameId);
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

  const handleStartNewRound = async() => {
    try {
      const result = await createGame(user.id);
      setGameId(result.gameId);
      navigate('/login/dashboard/game');
    } catch (err) {
      console.error(err);
      setError('Failed to start a new game');
    }
  };

  if (error) {
    return <div className="text-red-500 text-center mt-10">{error}</div>;
  }

  if (!gameResult) {
    return <div className="text-center mt-10">Loading summary...</div>;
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

    <div className="min-vh-100 d-flex flex-column align-items-center pt-5">
      <div className="container text-center">
        <Row className="justify-content-center">
          <Col md={8}>

            <div
              className="alert py-4 mt-5"
              role="alert"
              style={{ backgroundColor: '#004466' }}
            >
                <h1 style={{fontSize: '3rem', padding: '0.7rem', color: 'white' }}>
                Game Summary</h1>
            </div>
            <div
              className={`alert ${gameResult === 'won' ? 'alert-success' : 'alert-danger'
                } py-4 mt-5`}
              role="alert"
            >

              <h2 className="mb-0">
                {gameResult === 'won'
                  ? '🎉 Congratulations! You Won the Game!'
                  : '😢 Sorry! You Lost the Game.'}
              </h2>
            </div>
          </Col>
        </Row>

        <h2 className="h4 mb-5 mt-3 font-1" style = {{fontSize: '3rem', color:'white'}}>Your Cards</h2>

        {cards.length === 0 ? (
          <p className="text-muted">No cards found in this game.</p>
        ) : (
          <Row className="g-4">
            {cards.map((card, i) => {
              let style = {
                bg: 'bg-light',
                border: 'border-secondary',
                text: 'text-secondary',
                label: '🟤 Starter'
              };

              if (card.type === 'won') {
                style = {
                  bg: 'bg-success',
                  border: 'border-success',
                  text: 'text-success',
                  label: '✅ Won'
                };
              } else if (card.type === 'lost') {
                style = {
                  bg: 'bg-danger',
                  border: 'border-danger',
                  text: 'text-danger',
                  label: '❌ Missed'
                };
              }

              return (
                <Col key={i} xs={12} sm={6} md={4} lg={3}>
                  <Card
                    border={style.border.replace('border-', '')}  // 'success' / 'danger' / 'secondary'
                    className="text-center h-100"
                    style={{
                      fontSize: '14px',
                      minHeight: '400px',
                      minWidth: '300px',
                      backgroundColor: style.bg.includes('bg-') ? undefined : style.bg, // keep Bootstrap color class if using one
                    }}
                  >
                    <Card.Img
                      variant="top"
                      src={card.image_url}
                      alt={card.name}
                      style={{ height: '450px', objectFit: 'contain' }}
                    />
                    <Card.Body className="p-2">
                      <Card.Title className="mb-1" style={{ fontSize: '1rem' }}>
                        {card.name}
                      </Card.Title>
                      <Card.Text className="text-muted mb-1" style={{ fontSize: '0.85rem' }}>
                        Bad Luck Index: {card.bad_luck_index}
                      </Card.Text>
                      <div className={`fw-bold ${style.text}`} style={{ fontSize: '0.9rem' }}>
                        {style.label}
                      </div>
                    </Card.Body>
                  </Card>

                </Col>
              );
            })}
          </Row>
        )}

        <Row className="mt-5">
          <Col>
            <Button variant="primary" onClick={handleStartNewRound} size="lg">
              🔁 Play again
            </Button>
          </Col>
          <Col>
            <Button variant="primary" onClick={()=> navigate("/login/dashboard")} size="lg">
              ⬅️ to dashboard
            </Button>
          </Col>
        </Row>
      </div>
    </div>
    </div>
  );
}

export default Summary;