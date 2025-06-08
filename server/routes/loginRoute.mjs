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




// 1.	Frontend calls fetch('/api/login') with credentials.
// 2.	The server receives the request and:
// •	Uses passport-local to check username/password.
// •	If credentials are valid, it passes the user object to req.login().
// 3.	req.login(user):
// •	Calls passport.serializeUser(user, cb).
// •	The result (usually user.id or the full user object) is stored in the session.
// •	A session ID is stored in a cookie (connect.sid) and sent back in the response.
// 4.	Browser stores the session cookie (connect.sid) automatically — only if:
// •	credentials: 'include' is set in fetch
// •	express-session + cors are configured with credentials: true
// 5.	On later requests:
// •	The browser sends the cookie back automatically.
// •	passport.session() retrieves the session using that ID.
// •	passport.deserializeUser() runs, and req.user is rehydrated with the full user object.