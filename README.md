[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/ArqHNgsV)
# Exam #1: "Stuff Happens"
## Student: s339275 SHAHIMI ALI ELRIDA

## React Client Application Routes

**Route** `/`:
	•	Component: Home
	•	Purpose: Landing page of the application; provides the general introduction or entry point for users.

**Route** `/login`:
	•	Component: Login
	•	Purpose: Allows users to log in to their account.
	•	Props:
	•	handleLogin: function for submitting login credentials.
	•	user: current user state (to potentially redirect if already logged in).

**Route** `/demo`:
	•	Component: Demo
	•	Purpose: Allows anonymous users to play a single-round demonstration of the game without login.

**Route** `/instructions`:
	•	Component: Instructions
	•	Purpose: Displays game rules, explanation of game flow, and user distinctions (guest vs registered).

**Route** `/login/dashboard`:
	•	Component: Dashboard
	•	Purpose: Shows user-specific game history and allows the user to start a new game.
	•	Props:
	•	user: current logged-in user object.
	•	setUser: updates the user state.
	•	setGameId: function to store the selected game ID for the session.

**Route** `/login/dashboard/game`:
	•	Component: Game
	•	Purpose: Main game interface where the player plays the full game round-by-round.
	•	Props:
	•	user: current logged-in user object.
	•	setUser: updates the user state.
	•	gameId: current active game session ID.

**Route** `/login/dashboard/game/:gameId/summary`:
	•	Component: Summary
	•	Purpose: End-of-game summary view showing won cards and outcome of the specific game.
	•	Param: :gameId — ID of the completed game whose summary should be shown.
	•	Props:
	•	user: current user.
	•	gameId: current or last played game ID.
	•	setGameId: resets or updates game session tracking.

## API Server

### Authentication

#### **POST** `/api/login`
- **Request Body**:
  - username: string
  - password: string
- **Response**:
  - 200 OK → JSON object with logged-in user details
  - 401 Unauthorized or error text on failure

#### **POST** `/api/logout`
- **Request Parameters**: None  
- **Response**:
  - 200 OK → `null` (user is logged out)

#### **GET** `/api/login/current`
- **Request Parameters**: None  
- **Response**:
  - 200 OK → current user object if authenticated
  - 401 → `null`

---

### Game Lifecycle

#### **POST** `/api/user/:userId/game`
- **Request Body**:
  - status: "active"
  - start_time: ISO timestamp
  - end_time: null
  - failures: 0
- **Response**:
  - 200 OK → JSON object with the new game info

#### **PUT** `/api/user/:userId/game/:gameId`
- **Request Body**:
  - status: "won" or "lost"
  - end_time: ISO timestamp
- **Response**:
  - 200 OK → updated game object

---

### Game State & Cards

#### **GET** `/api/user/:userId/game/:gameId/result`
- **Response**:
  - 200 OK → `"won"` or `"lost"`

#### **GET** `/api/user/:userId/game/:gameId/progress`
- **Response**:
  - 200 OK → JSON object with game progress

#### **GET** `/api/user/:userId/game/:gameId/allCards`
- **Response**:
  - 200 OK → Array of all cards for the game

#### **GET** `/api/user/:userId/game/:gameId/cards/sorted`
- **Response**:
  - 200 OK → Player's cards sorted by `bad_luck_index`

#### **GET** `/api/user/:userId/game/:gameId/cards/random-card`
- **Response**:
  - 200 OK → Single random card object to guess

#### **POST** `/api/user/:userId/game/:gameId/cards/:cardId`
- **Request Body**:
  - type: "starter", "won", or "lost"
  - round: number
  - card_index: number
- **Response**:
  - 200 OK → Confirmation or inserted card object

#### **GET** `/api/user/:userId/game/:gameId/cards/summary`
- **Response**:
  - 200 OK → List of all non-lost cards with round and status

---

### User History

#### **GET** `/api/user/:userId/history`
- **Response**:
  - 200 OK → Array of all completed games with card outcomes and total results


## Database Tables

- Table `Users`  
  - Contains information about users of the system.  
  - **Fields:**  
    - `id` (INTEGER, PRIMARY KEY) – unique user ID  
    - `username` (TEXT, UNIQUE) – user’s chosen username  
    - `salt` (TEXT) – salt used for password hashing  
    - `saltedPassword` (TEXT) – hashed password with salt  

- Table `Cards`  
  - Stores all possible cards used in the game with a "bad luck" score.  
  - **Fields:**  
    - `id` (INTEGER, PRIMARY KEY) – unique card ID  
    - `name` (TEXT) – description of the card event  
    - `image_url` (TEXT) – file path to the card’s image  
    - `bad_luck_index` (REAL) – numerical score representing how unlucky the card is  

- Table `Games`  
  - Represents a single game session played by a user.  
  - **Fields:**  
    - `id` (INTEGER, PRIMARY KEY) – unique game ID  
    - `user_id` (INTEGER) – foreign key to `Users(id)`  
    - `status` (TEXT) – game status (e.g., in progress, won, lost)  
    - `start_time` (DATETIME) – timestamp when game started  
    - `end_time` (DATETIME, nullable) – timestamp when game ended  
    - `failures` (INTEGER) – number of incorrect guesses  

- Table `GameCards`  
  - Links cards to specific games and stores metadata about the round.  
  - **Fields:**  
    - `id` (INTEGER, PRIMARY KEY) – unique ID for each game-card instance  
    - `game_id` (INTEGER) – foreign key to `Games(id)`  
    - `card_id` (INTEGER) – foreign key to `Cards(id)`  
    - `type` (TEXT) – card type in the game context (e.g., starter, won, lost)  
    - `round` (INTEGER) – round number when the card was played  
    - `card_index` (INTEGER) – position of card during the round  

## Main React Components

- `Header` (in `Header.jsx`): Navigation header shown across pages; typically includes links like Demo, Login, and Instructions.
- `Home` (in `Home.jsx`): Landing page of the app where users start their journey.
- `Login` (in `Login.jsx`): Form interface for users to authenticate into the platform.
- `Instructions` (in `Instructions.jsx`): Presents the game rules, structure, and user distinctions (guest vs registered).
- `Demo` (in `Demo.jsx`): Enables guests to try a single-round version of the game.
- `Dashboard` (in `Dashboard.jsx`): Shows the user's game history and allows starting a new game session.
- `Game` (in `Game.jsx`): Core game view where players make decisions about card placement during rounds.
- `Summary` (in `Summary.jsx`): End-of-game summary component showing collected cards and the final result.
- `Api` (in `API/Api.jsx`): Contains all API functions used by the client to communicate with the server (authentication, game creation, card retrieval, etc.).

## Screenshot

**In-Game View:**  
![In-Game Screenshot](/durinGame.png)

**User History View:**  
![User History Screenshot](/userHistory.png)


## Users Credentials

- username: ali, password: password
- username: root, password: userRoot
