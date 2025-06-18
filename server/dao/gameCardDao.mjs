import db from '../create_database.mjs'
import {GameCard} from "../models.mjs"
import {Card} from "../models.mjs"

const GameCardDAO = {
  
    //get cards by gameId 
    getByGameId: (gameId) => {
      return new Promise((resolve, reject) => {
        db.all("SELECT * FROM GameCards WHERE game_id = ?", [gameId], (err, rows) => {
          if (err) return reject(err);
          resolve(rows.map(GameCard.fromRow));
        });
      });
    },

    getByGameIdSummary: (gameId) => {
      return new Promise((resolve, reject) => {
        const sql = `
          SELECT 
          gc.card_id, 
          c.name, 
          c.image_url, 
          c.bad_luck_index,
          gc.type
        FROM GameCards gc, Cards c
        WHERE gc.game_id = ? AND gc.card_id = c.id AND gc.type != 'lost'
        ORDER BY c.bad_luck_index ASC;
        `;
    
        db.all(sql, [gameId], (err, rows) => {
          if (err) reject(err);
          else resolve(rows); 
        });
      });
    },
  
    insert: (gameCard) => {
      return new Promise((resolve, reject) => {
        db.run(
          `INSERT INTO GameCards (id, game_id, card_id, type, round, card_index)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [gameCard.id, gameCard.game_id, gameCard.card_id, gameCard.type, gameCard.round, gameCard.card_index],
          function (err) {
            if (err) return reject(err);
            resolve(this.lastID);
          }
        );
      });
    },

    selectRandomCardForGame: (gameId) => {
      return new Promise( (resolve, reject) => {
        const sql = `
          SELECT * FROM Cards
          WHERE id NOT IN (
              SELECT card_id FROM GameCards WHERE game_id = ?
          )
          ORDER BY RANDOM() LIMIT 1
        `;
        db.get(sql, [gameId], (err, row) => {
          if (err) return reject(err);
          resolve(row ? Card.fromRow(row) : null);
        });

      })
    },

    getSortedCardsByGameId: (gameId) => {
      return new Promise((resolve, reject) => {
        const sql = `
          SELECT 
          gc.card_id, 
          c.name, 
          c.image_url, 
          c.bad_luck_index
        FROM GameCards gc, Cards c
        WHERE gc.game_id = ? AND gc.card_id = c.id AND gc.type != 'lost'
        ORDER BY c.bad_luck_index ASC;
        `;
    
        db.all(sql, [gameId], (err, rows) => {
          if (err) reject(err);
          else resolve(rows); 
        });
      });
    },

    updateGameCard: (gameId, cardId, updates) => {
      return new Promise((resolve, reject) => {
        const fields = [];
        const values = [];
    
   
        for (const key in updates) {
          fields.push(`${key} = ?`);
          values.push(updates[key]);
        }
    
        if (fields.length === 0) {
          return resolve(false); 
        }
    
        const updateSql = `
          UPDATE GameCards
          SET ${fields.join(', ')}
          WHERE game_id = ? AND card_id = ?
        `;
    
        const insertSql = `
          INSERT INTO GameCards (game_id, card_id, ${fields.map(f => f.split('=')[0]).join(', ')})
          VALUES (?, ?, ${fields.map(() => '?').join(', ')})
        `;
    

        const checkSql = `SELECT * FROM GameCards WHERE game_id = ? AND card_id = ?`;
    
        db.get(checkSql, [gameId, cardId], (err, row) => {
          if (err) return reject(err);
    
          if (row) {

            db.run(updateSql, [...values, gameId, cardId], function (err) {
              if (err) reject(err);
              else resolve(this.changes > 0);
            });
          } else {

            db.run(insertSql, [gameId, cardId, ...values], function (err) {
              if (err) reject(err);
              else resolve(true);
            });
          }
        });
      });
    },

    getCurrentCard(gameId, round) {
      return new Promise((resolve, reject) => {
        const sql = `
          SELECT * FROM GameCards
          WHERE game_id = ? AND round = ?
        `;
        db.get(sql, [gameId, round], (err, row) => {
          if (err) reject(err);
          else resolve(row);
        });
      });
    }

  };
  
  export default GameCardDAO;