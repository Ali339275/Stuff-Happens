import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import { check, validationResult } from 'express-validator';
import cardRouter from './routes/cardRoute.mjs';
import userRouter from './routes/userRoute.mjs';
import gameRouter from './routes/gameRoute.mjs';
import loginRouter from './routes/loginRoute.mjs';
import gameCardRouter from './routes/gameCardRoute.mjs';
import UserDAO from './dao/userDao.mjs';
import passport from 'passport';
import LocalStrategy from 'passport-local';
import session from 'express-session';


const app = express(); //app is the express instance 
const port = 3001;

//middleware

/*
this is the setup of your Express middleware, and every line 
here is crucial for enabling your backend server to communicate 
correctly with your frontend and to handle requests properly


*/
app.use(express.json());  //Allows your server to automatically parse incoming requests with JSON bodies
app.use(morgan('dev'));   //By default, express does not log the received requests,
                          //For debugging purposes, it is useful to activate a logging middleware, ex: morgan
                          // Morgan logs details about that request to your terminal.



const corsOptions = {
  origin: 'http://localhost:5173',  // 🔥 Allow requests only from your frontend
  optionsSuccessStatus: 200,        // For older browsers compatibility
  credentials: true                 // Allow cookies/session credentials
};
app.use(cors(corsOptions));;

/*
It controls which frontends are allowed to make requests.
Without it, browsers block cross-origin requests for security.
*/




// Tells Passport how to check a username and password when a login request is made, Local since we are 
// checking locally against our database
passport.use(new LocalStrategy({ usernameField: 'username' }, async function verify(username, password, cb) {
  const user = await UserDAO.getUser(username, password);
  if(!user)
    return cb(null, false, 'Incorrect username or password.');
    
  return cb(null, user); //Passport calls serializeUser() to decide what user info to save into the session.
}));

/*
“callback”:
It is a function provided by Passport internally that you call to indicate 
whether the authentication succeeded or failed.
*/

//HTTP is stateless — every request is separate

/* 
  Serialization and deserialization allow the server to know, 
   on every request, who the user is, without needing the user to log in again.

	•	When the user logs in once, the server stores information about them (usually their userId or 
  some unique identifier) in the session.

	•	On future requests, the server automatically knows which user is making 
  the request, because it reads the session, runs deserialize, and restores the user info to req.user.
*/


passport.serializeUser(function (user, cb) {
  cb(null, user);
});

passport.deserializeUser(function (user, cb) { 
  return cb(null, user);
  
});

/* 
It is a middleware function that:
	•	Checks whether the user is currently authenticated (i.e., logged in).
	•	Prevents unauthorized users (not logged in) from accessing certain protected API routes.
*/


const isLoggedIn = (req, res, next) => {
  if(req.isAuthenticated()) {
    return next();
  }
  return res.status(401).json({error: 'Not authorized'});
}

//	•	Sets up express-session, which enables the server to create and manage sessions.
app.use(session({
  secret: "secret",  //A secret key to sign the session ID cookie
  resave: false,  //Don’t force the session to be saved back to the store if it wasn’t modified
  saveUninitialized: false, //Don’t create sessions for unauthenticated users
}));

app.use(passport.initialize());     
app.use(passport.session());   //	•	Integrates Passport with express-session. + 	•	Enables persistent login sessions.
/*
	•	Reads the session (from cookies).
	•	Runs deserializeUser() to restore the req.user object.
*/  
app.use(passport.authenticate('session'));
//	•	It explicitly authenticates using the 'session' strategy on every request. Optional



//assign a base route (prefix) to each router you created.
app.use('/api/login', loginRouter);
app.use('/api/card', cardRouter);
app.use('/api/user', userRouter);
app.use('/api/user/:userId/game', gameRouter);
app.use('/api/user/:userId/game/:gameId/cards', gameCardRouter);



app.listen(port, () => {
    console.log('Server running on http://localhost:3001');
  });   //starts the server on the specified port (3000)
