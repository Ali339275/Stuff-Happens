import express from 'express';
import passport from 'passport';


const loginRouter = express.Router();

loginRouter.post('/', function(req, res, next) {
    passport.authenticate('local', (err, user, info) => {
      if (err)
        return next(err);
      if (!user) {
        // display wrong login messages
        return res.status(401).send(info);
      }
      // success, perform the login
      req.login(user, (err) => {
        if (err)
          return next(err);
        
        // req.user contains the authenticated user, we send all the user info back
        return res.status(201).json(req.user);
      });
    })(req, res, next);
});


loginRouter.post('/logout', (req, res) => {
    req.logout(() => {
      res.end();
    });
});

//This lets the frontend check if a user is already logged in, e.g. on page reload
loginRouter.get('/current', (req, res) => {
  console.log("Is Authenticated:", req.isAuthenticated(), "User:", req.user);
  if (req.isAuthenticated()) {
    res.json(req.user);
  } else {
    res.status(401).json({ error: 'Not authenticated' });
  }
});

export default loginRouter;
