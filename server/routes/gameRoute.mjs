import express from 'express';
import { Game, GameCard} from '../models.mjs';
import GameDAO from '../dao/gameDao.mjs';
import CardDAO from '../dao/cardDao.mjs';
import GameCardDAO from '../dao/gameCardDao.mjs';
import db from '../create_database.mjs'

const gameRouter = express.Router({ mergeParams: true });


//  POST /api/user/:userId/game  create game for user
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

//  PUT /api/user/:userId/game  update game satus and end time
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