import express from 'express'
import {Card} from "../models.mjs"
import cardDAO from "../dao/cardDao.mjs"

const cardRouter = express.Router();


cardRouter.get('/:cardId', async (req, res) => {
    try{
        const card = await cardDAO.getCardById(req.params.cardId);
        res.json(card);

    }catch(err){
        res.status(500).json({error: err.message});
    }
})



export default cardRouter;


