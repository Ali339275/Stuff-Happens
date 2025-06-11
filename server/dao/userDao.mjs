import db from '../create_database.mjs'
import {User} from "../models.mjs"
import crypto from 'crypto';

const UserDAO = {

  getAll: () => {
    return new Promise((resolve, reject) => {
      db.all("SELECT * FROM Users", [], (err, rows) => {
        if (err) return reject(err);
        resolve(rows.map(User.fromRow));
      });
    });
  },

  getById: (id) => {
    return new Promise((resolve, reject) => {
      db.get("SELECT * FROM Users WHERE id = ?", [id], (err, row) => {
        if (err) return reject(err);
        resolve(row ? User.fromRow(row) : null);
      });
    });
  },

  getByUsername: (username) => {
    return new Promise((resolve, reject) => {
      db.get("SELECT * FROM Users WHERE username = ?", [username], (err, row) => {
        if (err) return reject(err);
        resolve(row ? User.fromRow(row) : null);
      });
    });
  },

 
  insert: (user) => {
    return new Promise((resolve, reject) => {
      db.run(
        "INSERT INTO Users (id, username, salt, saltedPassword) VALUES (?, ?, ?, ?)",
        [user.id, user.username, user.salt, user.saltedPassword],
        function (err) {
          if (err) return reject(err);
          resolve(this.lastID);
        }
      );
    });
  },

  deleteById: (id) => {
    return new Promise((resolve, reject) => {
      db.run("DELETE FROM Users WHERE id = ?", [id], function (err) {
        if (err) return reject(err);
        resolve(this.changes > 0);
      });
    });
  },

  getUser: (username, password) => {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM Users WHERE username = ?';
      db.get(sql, [username], (err, row) => {
        if (err) { 
          reject(err); 
        }
        else if (row === undefined) { 
          resolve(false); 
        }
        else {
          const salt = row.salt;
          const db_hashedPassword = row.saltedPassword;
          const user = {id: row.id, username: row.username};
          
          crypto.scrypt(password, salt, 32, function(err, hashedPassword) {
            if (err) reject(err);
            if(!crypto.timingSafeEqual(Buffer.from(db_hashedPassword, 'hex'), hashedPassword))
              resolve(false);
            else
              resolve(user);
          });
        }
      });
    });
  },

  getGameHistory: (userId) => {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT 
          g.id AS gameId,
          g.status,
          c.name AS cardName,
          gc.type AS cardType,
          c.image_url AS image_url,
          c.bad_luck_index AS cardIndex,
          gc.round AS round
        FROM games g
        JOIN gameCards gc ON g.id = gc.game_id
        JOIN cards c ON gc.card_id = c.id
        WHERE g.user_id = ?
        ORDER BY g.id DESC, gc.card_index ASC;
      `;
  
      db.all(sql, [userId], (err, rows) => {
        if (err) return reject(err);
  
        const history = [];
  
        // Group rows by gameId
        for (const row of rows) {
          let game = history.find(g => g.gameId === row.gameId);
          if (!game) {
            game = {
              gameId: row.gameId,
              status: row.status,
              totalCards: 0,
              cards: []
            };
            history.push(game);
          }
  
          game.cards.push({
            cardName: row.cardName,
            cardType: row.cardType,
            image_url: row.image_url,
            cardIndex: row.cardIndex,
            round: row.round
          });
  
          game.totalCards += 1;
        }
  
        resolve(history);
      });
    });
  }

  


};



export default UserDAO;