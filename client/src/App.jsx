import Header from './components/Header';
import Home from './components/Home';
import Login from "./components/Login"
import Demo from "./components/Demo"
import Game from "./components/Game"
import Instructions from './components/Instructions';
import Dashboard from './components/Dashboard';
import Summary from './components/Summary';
import { Routes, Route, useNavigate } from 'react-router-dom';
import {logIn, logout, getCurrentUser} from './API/Api';
import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
    const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [gameId, setGameId] = useState(null);


  const handleLogin = async (credentials) => {
    const loggedInUser = await logIn(credentials);
    setUser(loggedInUser);
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    navigate("/login");
  };

  // useEffect(() => {
  //   async function checkLogin() {
  //     try {
  //       const currentUser = await getCurrentUser();
  //       if (currentUser) {
  //         setUser(currentUser);
  //       }

  //     } catch (err) {
  //       // Don't console error unless you want to debug
  //       setUser(null);
  //     }
  //   }
  
  //   checkLogin();
  // }, []);

  return (
    <>
      <Header onLogout={handleLogout} user={user} setUser={setUser} gameId={gameId}/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login handleLogin={handleLogin} user={user} />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/instructions" element={<Instructions />} />
        <Route path="/login/dashboard" element={<Dashboard user={user} setUser={setUser} setGameId={setGameId} />} />
        <Route path="/login/dashboard/game" element={<Game user={user} setUser={setUser} gameId={gameId} />} />
        <Route path="/login/dashboard/game/:gameId/summary" element={<Summary user={user} gameId={gameId} setGameId={setGameId} />} />
      </Routes>
    </>
  );
}

export default App;