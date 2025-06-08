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

//init
const app = express();
const port = 3001;

//middleware
app.use(express.json());  // to parse JSON bodies
app.use(morgan('dev'));   //app.use(morgan('dev')) is used to enable logging of incoming HTTP requests in your Express server


// Allow requests only from this specific origin, our frontend running on localhost:5173
const corsOptions = {
  origin: 'http://localhost:5173',
  optionsSuccessStatus: 200,
  credentials: true
};
app.use(cors(corsOptions));;

passport.use(new LocalStrategy({ usernameField: 'username' }, async function verify(username, password, cb) {
  const user = await UserDAO.getUser(username, password);
  if(!user)
    return cb(null, false, 'Incorrect username or password.');
    
  return cb(null, user);
}));

passport.serializeUser(function (user, cb) {
  cb(null, user);
});

passport.deserializeUser(function (user, cb) { 
  return cb(null, user);
  
});

const isLoggedIn = (req, res, next) => {
  if(req.isAuthenticated()) {
    return next();
  }
  return res.status(401).json({error: 'Not authorized'});
}

app.use(session({
  secret: "secret",
  resave: false,
  saveUninitialized: false,
}));
app.use(passport.initialize());     // 
app.use(passport.session());        // 
app.use(passport.authenticate('session'));


app.use('/api/login', loginRouter);
app.use('/api/card', cardRouter);
app.use('/api/user', userRouter);
app.use('/api/user/:userId/game', gameRouter);
app.use('/api/user/:userId/game/:gameId/cards', gameCardRouter);



app.listen(port, () => {
    console.log('Server running on http://localhost:3001');
  }); //to open the server
