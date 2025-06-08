import express from 'express'
import {Card} from "../models.mjs"
import cardDAO from "../dao/cardDao.mjs"

const cardRouter = express.Router();

cardRouter.get('/', async (req, res) => {
    try{
        const cards = await cardDAO.getAllCards();
        res.json(cards);
    }
    catch (err){
        res.status(500).json({error: err.message});
    }
})

cardRouter.get('/:cardId', async (req, res) => {
    try{
        const card = await cardDAO.getCardById(req.params.cardId);
        res.json(card);

    }catch(err){
        res.status(500).json({error: err.message});
    }
})

cardRouter.post('/', async (req, res) => {
    try{    
        const { id, name, image_url, bad_luck_index } = req.body;
        const newCard = new Card(id, name, image_url, bad_luck_index);
        const response = await cardDAO.insertCard(newCard);

        res.json(response)
    }catch(err){
        res.status(500).json({error: err.message});
    }

})

cardRouter.delete('/:id', async (req, res) => {
    try{
        const id = req.params.id;
        const success = await cardDAO.deleteCardById(id);
        if (success) res.sendStatus(204);
        else res.status(404).json({ error: 'card not found' });

    }catch(err){
        res.status(500).json({error: err.message})
    }
})


export default cardRouter;


