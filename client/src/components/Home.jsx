import { useNavigate } from "react-router-dom";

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
        <button onClick={() => navigate('/demo')} style={styles.button}>Demo</button>
        <button onClick={() => navigate('/login')} style={styles.button}>Login</button>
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
      gap: '2rem',
    },
    button: {
      backgroundColor: '#004466',
      color: 'white',
      padding: '1.2rem 2.5rem',  // bigger padding for larger size
      fontSize: '1.2rem',       // larger text
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      boxShadow: '0px 4px 10px rgba(0,0,0,0.2)',
    }
};