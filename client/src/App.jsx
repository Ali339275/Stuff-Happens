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


  // This is an arrow function assigned
  const handleLogin = async (credentials) => {
    const loggedInUser = await logIn(credentials);
    setUser(loggedInUser);
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    navigate("/login");
  };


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


/* 
Hooks are functions in React that let you use state, side effects,
 and other React features inside functional components.

useEffect is a Hook for handling side effects in a component.

...credentials to pass properties of credentials

since the Button type is submit when I press it will submit the nearest parent Form

→ Whenever state or props change:
	•	✔️ React automatically re-renders the component.
	•	✔️ This means React recalculates “what should the UI look like now” and updates the browser accordingly.

	•	Rendering is updating the view inside the page.
	•	✔️ It happens without a full page reload.
	•	React replaces or updates only what changed.


  Render:            Convert JS (or React code) → HTML
  Initial render:    the first time the UI is drawn   (User Interface.)
  Re-render:         UI updates when state/props change



  DOM = Document Object Model
  -The DOM is how JavaScript interacts with the web page.

  -A tree-like structure of HTML elements

      <h1>Title</h1>        ← Heading element
      <p>Paragraph</p>      ← Paragraph element
      <button>Click</button>← Button element
      <img src="photo.jpg"> ← Image element
      <a href="/">Home</a>  ← Link element
      <ul><li>Item</li></ul>← List elements
      <input type="text">   ← Input form element
      <div>Content</div>    ← Division/container element

  

  -The DOM is how your browser understands and represents an 
  HTML page, and how JavaScript reads and modifies what the user sees.


  Component: A function or class that returns JSX to render part of the UI (a visual piece of the page).
    ex: function Greeting() {
          return <h1>Hello!</h1>;
        }
    •	Accept props (inputs).
    •	Manage state (via hooks like useState).
    •	Render UI.
  
  Hook:
    •	A utility function provided by React to add functionality inside components.
    •	Cannot be used outside of a component.
    function Counter() {
    const [count, setCount] = useState(0);  // useState is a hook

  Form: in Login is:
    -a controlled form because the input values are tied to React state (credentials) and updated via onChange.
    -A form is controlled when the form inputs are fully controlled by React state
    -If you remove the value={...}, the input would manage its own internal state — that would be uncontrolled
        -No value or onChange. The browser DOM manages the input state. React doesn’t track it.
  

*/