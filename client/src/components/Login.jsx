import { useState } from "react";
import { Form, Button, Container } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function Login(props) {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  //This is an arrow function assigned
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await props.handleLogin(credentials);
      navigate('/login/dashboard'); 
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <Container
        fluid
        className="d-flex justify-content-center align-items-center"
        style={{ height: '100vh' }} 
        >
        <img 
            src="/login_image.png"
            alt="Game Background"
            style={styles.backgroundImage}
        />
        <div style={{
                width: '100%',
                maxWidth: '400px',
                transform: 'scale(1.4)',
                transformOrigin: 'center',
            }}>
            <Form onSubmit={handleSubmit}>
            <h2 className="text-center mb-4">Login</h2>

            <Form.Group controlId="username">
                <Form.Label style={{fontWeight: 'bold' }}>
                    Username</Form.Label>
                <Form.Control
                type="text"
                name="username"
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                required
                /> 
            </Form.Group>

            <Form.Group controlId="password" className="mt-3">
                <Form.Label style={{fontWeight: 'bold' }}>
                    Password</Form.Label>
                <Form.Control
                type="password"
                name="password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                required
                />
            </Form.Group>

            {error && <p className="text-danger mt-2">{error}</p>}

            <div className="d-flex justify-content-between mt-4">
                <Link className="btn btn-secondary" to="/">Cancel</Link>
                <Button type="submit">Login</Button>
            </div>
            </Form>
        </div>
        </Container>
  );
}



const styles = {

    backgroundImage: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transform: 'scale(1.0)',   
        transformOrigin: 'center',
        zIndex: 0,
      },
}
export default Login;

