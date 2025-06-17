
import db from '../create_database.mjs'
import {Game, Card, GameCard, User} from '../models.mjs';

const GameDAO = {

  // getAll: () => {
  //   return new Promise((resolve, reject) => {
  //     db.all("SELECT * FROM Games", [], (err, rows) => {
  //       if (err) return reject(err);
  //       resolve(rows.map(Game.fromRow));
  //     });
  //   });
  // },

  
  getById: (id) => {
    return new Promise((resolve, reject) => {
      db.get("SELECT * FROM Games WHERE id = ?", [id], (err, row) => {
        if (err) return reject(err);
        resolve(row ? Game.fromRow(row) : null);
      });
    });
  },

  
  // getByUserId: (userId) => {
  //   return new Promise((resolve, reject) => {
  //     db.all("SELECT * FROM Games WHERE user_id = ?", [userId], (err, rows) => {
  //       if (err) return reject(err);
  //       resolve(rows.map(Game.fromRow));
  //     });
  //   });
  // },

  insert: (game) => {
    return new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO Games (id, user_id, status, start_time, end_time, failures)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [game.id, game.user_id, game.status, game.start_time, game.end_time, game.failures],
        function (err) {
          if (err) return reject(err);
          resolve(this.lastID);
        }
      );
    });
  },

  updateStatusAndEndTime: (gameId, status, endTime) => {
    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE Games SET status = ?, end_time = ? WHERE id = ?`,
        [status, endTime, gameId],
        function (err) {
          if (err) return reject(err);
          resolve(this.changes > 0);
        }
      );
    });
  },

  getGameStats(gameId) {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT 
          COALESCE(SUM(CASE WHEN type = 'won' THEN 1 ELSE 0 END), 0) AS correct,
          COALESCE(SUM(CASE WHEN type = 'lost' THEN 1 ELSE 0 END), 0) AS failures,
          COUNT(*) + 1 AS round
        FROM GameCards
        WHERE game_id = ?
      `;
  
      db.get(sql, [gameId], (err, row) => {
        if (err) reject(err);
        else resolve(row); // row = { correct: number, failures: number, round: number }
      });
    });
  },

   getGameStatus(gameId, userId) {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT status FROM Games
        WHERE id = ? AND user_id = ?
      `;
  
      db.get(sql, [gameId, userId], (err, row) => {
        if (err) return reject(err);
        if (!row) return resolve(null); // game not found
        resolve(row.status); // return the 'status' string directly
      });
    });
  },

  getMyGameCards(gameId) {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT c.id, c.name, c.image_url, c.bad_luck_index, gc.type
        FROM Cards c, GameCards gc
        WHERE c.id = gc.card_id AND gc.game_id = ?
      `;
  
      db.all(sql, [gameId], (err, rows) => {
        if (err) return reject(err);
        if (!rows) return resolve([]);
        resolve(rows.map(row => ({
          id: row.id,
          name: row.name,
          image_url: row.image_url,
          bad_luck_index: row.bad_luck_index,
          type: row.type
        })));
      });
    });
  }


}

export default GameDAO;

