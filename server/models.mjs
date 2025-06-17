export class Card {
    constructor(id, name, imageUrl, badLuckIndex) {
        this.id = id;
        this.name = name;
        this.image_url = imageUrl;
        this.bad_luck_index = badLuckIndex;
    }

    static fromRow(row) {
        return new Card(row.id, row.name, row.image_url, row.bad_luck_index);
    }
}

export class User {
    constructor(id, username, salt, saltedPassword) {
        this.id = id;
        this.username = username;
        this.salt = salt;
        this.saltedPassword = saltedPassword;
    }

    static fromRow(row) {
        return new User(row.id, row.username, row.salt, row.saltedPassword);
    }

}

export class Game {
    constructor(id, userId, status, startTime, endTime, failures) {
        this.id = id;
        this.user_id = userId;
        this.status = status; // 'in_progress', 'won', 'lost'
        this.start_time = startTime;
        this.end_time = endTime;
        this.failures = failures;
    }

    static fromRow(row) {
        return new Game(row.id, row.user_id, row.status, row.start_time, row.end_time, row.failures);
    }

}

export class GameCard {
    constructor(id, game_id, card_id, type, round, card_index) {
      this.id = id;
      this.game_id = game_id;
      this.card_id = card_id;
      this.type = type; // 'starter', 'proposed', 'won', 'discarded'
      this.round = round;
      this.card_index = card_index;
    }

    static fromRow(row) {
        return new GameCard(row.id, row.game_id, row.card_id, row.type, row.round, row.card_index);
    }
}
