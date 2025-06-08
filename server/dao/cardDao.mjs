import db from '../create_database.mjs'
import {Card} from "../models.mjs"

const CardDAO = {
    
    getAllCards: () => {
      return new Promise((resolve, reject) => {
        db.all("SELECT * FROM Cards", [], (err, rows) => {
          if (err) return reject(err);
          resolve(rows.map(row => Card.fromRow(row)));
        });
      });
    },
  
    getCardById: (id) => {
      return new Promise((resolve, reject) => {
        db.get("SELECT * FROM Cards WHERE id = ?", [id], (err, row) => {
          if (err) return reject(err);
          if (!row) return resolve(null);
          resolve(Card.fromRow(row));
        });
      });
    },
  
    insertCard: (card) => {
      return new Promise((resolve, reject) => {
        db.run(
          "INSERT INTO Cards (id, name, image_url, bad_luck_index) VALUES (?, ?, ?, ?)",
          [card.id, card.name, card.image_url, card.bad_luck_index],
          function (err) {
            if (err) return reject(err);
            resolve(this.lastID);
          }
        );
      });
    },
  
    deleteCardById: (id) => {
      return new Promise((resolve, reject) => {
        db.run("DELETE FROM Cards WHERE id = ?", [id], function (err) {
          if (err) return reject(err);
          resolve(this.changes > 0);
        });
      });
    },

    getAvailableCardsForGame: (gameId) => {
      return new Promise((resolve, reject) => {
        const sql = `
          SELECT * FROM Cards
          WHERE id NOT IN (
            SELECT card_id FROM GameCards WHERE game_id = ?
          )
        `;
        db.all(sql, [gameId], (err, rows) => {
          if (err) return reject(err);
          resolve(rows.map(Card.fromRow));
        });
      });
    },

    getRandomCards: (count) => {
      return new Promise((resolve, reject) => {
        db.all(`SELECT * FROM Cards ORDER BY RANDOM() LIMIT ?`, [count], (err, rows) => {
          if (err) return reject(err);
          resolve(rows.map(Card.fromRow));
        });
      });
    },

  };

  
  
  export default CardDAO;

