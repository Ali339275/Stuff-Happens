import { useNavigate } from "react-router-dom";

function Header(props) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:3001/api/login/logout", {
        method: "POST",
        credentials: "include",  //include this to send session cookie
      });
  
      props.setUser(null);       // Clear frontend state
      navigate("/");             // Redirect to home or login
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <header style={styles.header}>
  <h1 style={styles.title}>Welcome to Stuff Happens!</h1>
  
  {props.user && (
    <h1>Hello {props.user.username}</h1> 
  )}
  
  <button onClick={handleLogout} style={styles.button}>
    Logout
  </button>
</header>
  );
}
export default Header;

const styles = {
    header: {
      position: 'fixed',      // or 'absolute' if preferred
      top: 0,
      left: 0,
      width: '100vw',
      height: '60px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 2rem',
      backgroundColor: '#004466',
      color: '#fff',
      zIndex: 10,             // ensure it stays above the background
      boxSizing: 'border-box'
    },
    title: {
      margin: 0,
      fontSize: '1.2rem',
      fontWeight: 'bold'
    },
    button: {
      backgroundColor: '#ff6b6b',
      border: 'none',
      padding: '0.5rem 1rem',
      borderRadius: '5px',
      color: 'white',
      fontWeight: 'bold',
      cursor: 'pointer'
    }
  };