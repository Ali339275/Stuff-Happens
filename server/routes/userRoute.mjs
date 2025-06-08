import express from 'express'
import {User} from '../models.mjs'
import UserDAO from '../dao/userDao.mjs'
import crypto from 'crypto';


const userRouter = express.Router();

// 🔹 GET /api/user – Get all users
userRouter.get('/', async (req, res) => {
    try {
      const users = await UserDAO.getAll();
      res.json(users);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  
  // 🔹 GET /api/user/:id – Get user by ID
  userRouter.get('/:id', async (req, res) => {
    try {
      const user = await UserDAO.getById(req.params.id);
      if (user) res.json(user);
      else res.status(404).json({ error: 'User not found' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  
  // 🔹 GET /api/user/username/:username – Get user by username
  userRouter.get('/username/:username', async (req, res) => {
    try {
      const user = await UserDAO.getByUsername(req.params.username);
      if (user) res.json(user);
      else res.status(404).json({ error: 'User not found' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  
  // 🔹 POST /api/user – Insert a new user
  userRouter.post('/', async (req, res) => {
    const { username, saltedPassword } = req.body;
  
    if (!username || !saltedPassword) {
      return res.status(400).json({ error: 'Username and password are required.' });
    }
  
    const id = Date.now(); // or you can let DB auto-increment
    const salt = crypto.randomBytes(16).toString('hex');
  
    // Hash the password with salt
    crypto.scrypt(saltedPassword, salt, 32, async (err, hashedBuffer) => {
      if (err) {
        return res.status(500).json({ error: 'Hashing failed' });
      }
  
      const hashedPassword = hashedBuffer.toString('hex');
      const newUser = new User(id, username, salt, hashedPassword);
  
      try {
        const insertedId = await UserDAO.insert(newUser);
        res.status(201).json({ id: insertedId });
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    });
  });
  
  // 🔹 DELETE /api/user/:id – Delete user by ID
  userRouter.delete('/:id', async (req, res) => {
    try {
      const deleted = await UserDAO.deleteById(req.params.id);
      if (deleted) res.sendStatus(204);
      else res.status(404).json({ error: 'User not found' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });


  //get user history for all games 
  userRouter.get('/:userId/history', async (req, res) => {
    const { userId } = req.params;
  
    try {
      const history = await UserDAO.getGameHistory(userId);
      res.json(history);
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch game history', details: err.message });
    }
  });
  

  export default userRouter;

