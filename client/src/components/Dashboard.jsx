import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserHistory, createGame } from '../API/Api';
import Button from 'react-bootstrap/Button';
import { Card, Col, Container, Row } from 'react-bootstrap';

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
      <Container className="py-5">

        <div className="d-flex flex-column align-items-center mb-5">
          <Button
            onClick={handleStartGame}
            variant="success"
            className="mb-3"
            style={{
              padding: '12px 24px',
              fontSize: '2rem',
              borderRadius: '99px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            }}
          >
            🎮 Start New Game
          </Button>
          <Button variant="primary">📜 Your Game History</Button>
        </div>

        {error && (
          <p className="text-danger text-center mb-4">{error}</p>
        )}

        {history.length === 0 ? (
          <div
          className="alert py-2 mt-3"
          role="alert"
          style={{ backgroundColor: '#004466' }}
          > 
            <p className="text-center" style={{ fontSize: '4rem', color: 'white'}}>No game history found.</p>
          </div>
          
        ) : (
          <div className="space-y-5">
            {history.map((game, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded shadow-sm mb-5"
              >
                <h4 className="text-dark mb-2">Game #{game.gameId}</h4>
                <p className="text-muted">
                  Status: <strong>{game.status}</strong> — Total Cards: <strong>{game.totalCards}</strong>
                </p>

                <Row className="mt-3">
                  {game.cards.map((card, i) => {
                    let border = 'secondary';
                    let label = '🟤 Starter';
                    let textClass = 'text-secondary';

                    if (card.cardType === 'won') {
                      border = 'success';
                      label = '✅ Won';
                      textClass = 'text-success';
                    } else if (card.cardType === 'lost') {
                      border = 'danger';
                      label = '❌ Missed';
                      textClass = 'text-danger';
                    }

                    return (
                      <Col key={i} xs={6} sm={4} md={3} lg={3} xl={2} className="mb-3">
                        <Card
                          border={border}
                          className="text-center h-100"
                          style={{ 
                            fontSize: '14px',   
                            minHeight: '350px',       // increase height 
                            minWidth: '200px',        // increase width
                            padding: '0.5rem'
                            }}
                        >
                          <Card.Img
                            variant="top"
                            src={card.image_url}
                            alt={card.cardName}
                            style={{
                              height: '250px',
                              objectFit: 'contain',
                            }}
                          />
                          <Card.Body className="p-2">
                            <Card.Text className="text-muted mb-1" style={{ fontSize: '0.7rem' }}>
                              Bad Luck Index: {card.cardIndex}
                            </Card.Text>
                            <div className={`fw-bold ${textClass}`} style={{ fontSize: '0.75rem' }}>
                              {label}
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                    );
                  })}
                </Row>
              </div>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}

export default Dashboard;