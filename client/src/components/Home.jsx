import { useNavigate } from "react-router-dom";
import Button from 'react-bootstrap/Button';

export default function Home() {
  const navigate = useNavigate();


  return (
    <div style={styles.container}>
      <img 
        src="/welcome_image.png" 
        alt="Game Background" 
        style={styles.backgroundImage}
      />
      <div style={styles.overlay}>
        <div style={styles.topButtons}>
          <Button variant="primary" style={styles.button} onClick={() => navigate('/demo')}>Demo</Button>
          <Button variant="primary" style={styles.button} onClick={() => navigate('/login')}>Login</Button>
        </div>
        <Button variant="danger" style={{ ...styles.button, marginTop: '1.5rem' }} onClick={() => navigate('/Instructions')}>
          Game Instructions
        </Button>
      </div>
    </div>
  );
}

const styles = {
    container: {
      position: 'relative',
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
    },
    backgroundImage: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transform: 'scale(1.0)',      // 👈 zoom out the image
      transformOrigin: 'center',
      zIndex: 0,
    },
    overlay: {
      position: 'absolute',
      top: '75%',  // moved lower (was 60%)
      left: '50%',
      transform: 'translate(-50%, -50%)',
      zIndex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '2rem',
    },
    topButtons: {
      display: 'flex',
      gap: '2rem',
    },
    button: {
      fontSize: '1.5rem',       // ~2x default size
      padding: '1rem 2rem',
    },
};