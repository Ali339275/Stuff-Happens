import express from 'express';
import {GameCard} from '../models.mjs';
import GameCardDAO from '../dao/gameCardDao.mjs';
import GameDAO from '../dao/gameDao.mjs';

const gameCardRouter = express.Router({ mergeParams: true });

// 🔹 GET /api/user/:userId/game/cards → get all cards for this user's game
gameCardRouter.get('/', async (req, res) => {
  const userId = req.params.userId;
  try {
    const games = await GameDAO.getByUserId(userId);
    if (games.length === 0) return res.status(404).json({ error: 'Game not found for user' });

    const gameId = games[0].id;
    const cards = await GameCardDAO.getByGameId(gameId);
    res.json(cards);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 🔹 POST /api/user/:userId/game/cards → add new card to user's game
gameCardRouter.post('/', async (req, res) => {
  const userId = req.params.userId;
  const gameId = req.params.gameId;
  const { id, name, image_url, bad_luck_index, round } = req.body;

  console.log(req.body)

  try {
    const iD = Date.now();
    const newGameCard = new GameCard(iD, gameId, id, 'starter', round, bad_luck_index);
    const insertedId = await GameCardDAO.insert(newGameCard);
    res.status(201).json({ id: insertedId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//insert random card for a game with its status 
gameCardRouter.post('/:cardId', async (req, res) => {
  const { userId, gameId } = req.params;
  const { cardId } = req.params;
  const { type, round, card_index } = req.body;

  try {
    const id = Date.now(); // or use UUID if preferred

    const gameCard = {
      id,
      game_id: gameId,
      card_id: cardId,
      type,
      round,
      card_index
    };

    const inserted = await GameCardDAO.insert(gameCard);

    if (!inserted) {
      return res.status(400).json({ error: 'Failed to insert game card' });
    }

    res.status(201).json({ message: 'Game card inserted successfully', cardId: inserted });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});


//select random card for a game to insert after
gameCardRouter.get('/random-card', async (req, res) => {
  const gameId  = req.params.gameId;

  try {
    const card = await GameCardDAO.selectRandomCardForGame(gameId);

    if (card) {
      
      res.json(card);
    } else {
      res.status(404).json({ error: 'No available cards left for this game' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});


//get cards sorted for a specefic game
gameCardRouter.get('/sorted', async (req, res) => {
  const gameId = req.params.gameId;

  try {
    const sortedCards = await GameCardDAO.getSortedCardsByGameId(gameId);
    res.json(sortedCards);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch sorted cards', details: err.message });
  }
});

// Update a specific game card
gameCardRouter.post('/:cardId', async (req, res) => {
  const { userId, gameId } = req.params;
  const { cardId } = req.params;
  const updates = req.body;

  try {
    // You can also validate here: e.g., that 'round' is a number, 'type' is one of 'starter', 'won', 'lost', etc.
    const updated = await GameCardDAO.updateGameCard(gameId, cardId, updates);

    if (!updated) {
      return res.status(404).json({ error: 'Card not found or update failed' });
    }

    res.json({ message: 'Game card updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

gameCardRouter.get("/current", async(req, res)=> {
  const { userId, gameId } = req.params;
  const round = req.body;

  try{
    const currentCard = await GameCardDAO.getCurrentCard(gameId, round);

    if(!currentCard){
      return res.status(404).json({ error: 'Card not found or update failed' });
    }
    res.status(200).json(currentCard);
  }
  catch(err){
    console.error(err);
    res.status(500).json({ error: 'Database error', details: err.message });
  }
})

//get summary of cards for a specific game
gameCardRouter.get('/summary', async (req, res) => {
  const userId = req.params.userId;
  try {
    const gameId = req.params.gameId 
    const cards = await GameCardDAO.getByGameIdSummary(gameId);
    res.json(cards);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 DELETE /api/user/:userId/game/cards → remove all cards from this user's game
// gameCardRouter.delete('/', async (req, res) => {
//   const userId = req.params.userId;
//   try {
//     const games = await GameDAO.getByUserId(userId);
//     if (games.length === 0) return res.status(404).json({ error: 'Game not found for user' });

//     const gameId = games[0].id;
//     const deletedCount = await GameCardDAO.deleteByGameId(gameId);
//     res.status(200).json({ deleted: deletedCount });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

  //selectCard, cardGuess,

export default gameCardRouter;