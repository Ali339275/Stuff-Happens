import express from 'express';
import { Game, GameCard} from '../models.mjs';
import GameDAO from '../dao/gameDao.mjs';
import CardDAO from '../dao/cardDao.mjs';
import GameCardDAO from '../dao/gameCardDao.mjs';
import db from '../create_database.mjs'

const gameRouter = express.Router({ mergeParams: true });

//  GET /api/user/:userId/game → get the user's single game
gameRouter.get('/', async (req, res) => {
  const userId = req.params.userId;
  try {
    const games = await GameDAO.getByUserId(userId);
    if (games.length > 0) res.json(games);
    else res.status(404).json({ error: 'Game not found for this user' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  POST /api/user/:userId/game → create game for user
gameRouter.post('/', async (req, res) => {
  const userId = req.params.userId;
  const {status, start_time, end_time, failures } = req.body;

  try {

    let id = Date.now();
    const newGame = new Game(id, userId, status, start_time, end_time, failures);
    const gameId = await GameDAO.insert(newGame);

    const starterCards = await CardDAO.getRandomCards(3);

    let nextId = Date.now()+1;

    for (let i = 0; i < starterCards.length; i++) {
      const card = starterCards[i];
      const gameCard = new GameCard(
        nextId + i,     
        gameId,        
        card.id,
        'starter',     
        0,             
        card.bad_luck_index 
      );
      await GameCardDAO.insert(gameCard);
    }


    res.status(201).json({ gameId: gameId});

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  PUT /api/user/:userId/game → update user's game
gameRouter.put('/:gameId', async (req, res) => {
  const gameId = req.params.gameId;
  const { status, end_time } = req.body;

  try {
  
    const updated = await GameDAO.updateStatusAndEndTime(gameId, status, end_time);
    if (updated) res.status(200).json({ message: 'Game status updated' });
    else res.status(400).json({ error: 'Update failed' });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// gameRouter.put('/:gameId/end', async (req, res) => {
//   const  gameId  = req.params.gameId;
//   const { outcome}  = req.body;

//   if (!outcome) {
//     return res.status(400).json({ error: 'Outcome is required' });
//   }

//   try {
//     await GameDAO.endGame(gameId, outcome);
//     res.status(200).json({ message: 'Game ended successfully' });
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to end game', details: err.message });
//   }
// });

//for test use
gameRouter.get('/:gameId/available-cards', async (req, res) => {
  const gameId = req.params.gameId;
  console.log(gameId)
  try {
    const availableCards = await CardDAO.getAvailableCardsForGame(gameId);
    res.json(availableCards);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

gameRouter.get('/:gameId/result', async(req, res) => {
  const gameId = req.params.gameId;

  try{
    const game = await GameDAO.getById(gameId);
    if (!game) return res.status(404).json({ error: 'Game not found for user' });
    res.status(200).json(game.status);
  }catch(err){
    res.status(500).json({error: err.message});
  }
})

// gameRouter.put('/:gameId', async (req, res) => {
//   const { userId, gameId } = req.params;
//   const { status } = req.body;



//   try {
//     const sql = `UPDATE Games SET status = ? WHERE id = ? AND user_id = ?`;
//     db.run(sql, [status, gameId, userId], function (err) {
//       if (err) {
//         return res.status(500).json({ error: 'Database error', details: err.message });
//       }
//       res.json({ message: 'Game status updated successfully' });
//     });
//   } catch (err) {
//     res.status(500).json({ error: 'Unexpected server error', details: err.message });
//   }
// });

// gameRouter.get('/:gameId/result', async (req, res) => {
//   const gameId = req.params.gameId;

//   try {
//     const sql = `SELECT status FROM Games WHERE id = ?`;
//     db.run(sql, [gameId], function (err, row) {
//       if (err) {
//         return res.status(500).json({ error: 'Database error', details: err.message });
//       }
//       if (!row) {
//         return res.status(404).json({ error: 'Game not found' });
//       }
//       res.json({ status: row.status });
//     });
//     res.json(availableCards);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });


gameRouter.get('/:gameId/progress', async (req, res) => {
  const { userId, gameId } = req.params;
  try {

    const cards = await GameCardDAO.getSortedCardsByGameId(gameId)

    const stats = await GameDAO.getGameStats(gameId);

    const status = await GameDAO.getGameStatus(gameId, userId);


    res.json({
      initialCards: cards,
      correct: stats.correct || 0,
      failures: stats.failures || 0,
      currentround: stats.round || 1,
      status: status || 'active'

    });

  

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch game progress.' });
  }
});

gameRouter.get('/:gameId/allCards', async (req, res) => {
  const gameId = req.params.gameId;

  try {
    const cards = await GameDAO.getMyGameCards(gameId);
    console.log(cards)
    if (cards.length > 0) {
      res.json(cards);
    } else {
      res.status(404).json({ error: 'No cards found for this game' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}); 


export default gameRouter;