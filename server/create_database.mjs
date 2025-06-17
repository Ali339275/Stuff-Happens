import sqlite from 'sqlite3'

const createCardTable = `
                            CREATE TABLE IF NOT EXISTS Cards (
                            id INTEGER NOT NULL PRIMARY KEY,
                            name TEXT NOT NULL,
                            image_url TEXT NOT NULL,
                            bad_luck_index REAL NOT NULL
                            );`

const createUserTable = `
                            CREATE TABLE IF NOT EXISTS Users (
                                id INTEGER PRIMARY KEY,
                                username TEXT NOT NULL UNIQUE,
                                salt TEXT NOT NULL,
                                saltedPassword TEXT NOT NULL
                            );`  
                        
const createGameTable = `
                            CREATE TABLE IF NOT EXISTS Games (
                                id INTEGER PRIMARY KEY,
                                user_id INTEGER,
                                status TEXT NOT NULL, 
                                start_time DATETIME NOT NULL,
                                end_time DATETIME,
                                failures INTEGER DEFAULT 0,
                                FOREIGN KEY (user_id) REFERENCES Users(id)
                            );`     
                        
const createGameCardTable = `
                            CREATE TABLE IF NOT EXISTS GameCards (
                                id INTEGER PRIMARY KEY,
                                game_id INTEGER NOT NULL,
                                card_id INTEGER NOT NULL,
                                type TEXT NOT NULL,
                                round INTEGER,
                                card_index INTEGER,
                                FOREIGN KEY (game_id) REFERENCES Games(id),
                                FOREIGN KEY (card_id) REFERENCES Cards(id)
                            );`
                        
                            const insertCards = `
                            INSERT OR REPLACE INTO Cards (
                            id, name, image_url, bad_luck_index)
                            VALUES
                            (1, "Pulled a hamstring during warm-up", "/src/images/sport_1.png", 88.0),
                            (2, "Dropped the winning catch", "/src/images/sport_2.png", 83.0),
                            (3, "Missed an open goal", "/src/images/sport_3.png", 81.0),
                            (4, "Twisted ankle off the court", "/src/images/sport_4.png", 74.0),
                            (5, "Tore ACL in training", "/src/images/sport_5.png", 97.0),
                            (6, "Forgot gear for tournament", "/src/images/sport_6.png", 69.0),
                            (7, "Knocked out in first round", "/src/images/sport_7.png", 77.0),
                            (8, "Cramped mid-marathon", "/src/images/sport_8.png", 73.0),
                            (9, "Fell at the finish line", "/src/images/sport_9.png", 76.5),
                            (10, "Hit in the face by a ball", "/src/images/sport_10.png", 64.0),
                            (11, "Benched the entire season", "/src/images/sport_11.png", 90.0),
                            (12, "Wrong shoes on match day", "/src/images/sport_12.png", 63.0),
                            (13, "Disqualified for false start", "/src/images/sport_13.png", 70.0),
                            (14, "Lost by 0.01 seconds", "/src/images/sport_14.png", 58.5),
                            (15, "Missed the match arriving late", "/src/images/sport_15.png", 67.5),
                            (16, "Disqualified on doping suspicion", "/src/images/sport_16.png", 98.0),
                            (17, "Threw up during race", "/src/images/sport_17.png", 65.5),
                            (18, "Opponent no-showed", "/src/images/sport_18.png", 12.0),
                            (19, "Bike tire burst mid-race", "/src/images/sport_19.png", 79.5),
                            (20, "Scored an own goal", "/src/images/sport_20.png", 84.5),
                            (21, "Choked under pressure", "/src/images/sport_21.png", 82.0),
                            (22, "Unfair red card", "/src/images/sport_22.png", 80.0),
                            (23, "No warm-up start", "/src/images/sport_23.png", 45.0),
                            (24, "Pulled muscle lifting", "/src/images/sport_24.png", 72.0),
                            (25, "Coach forgot your name", "/src/images/sport_25.png", 50.0),
                            (26, "Lost team jersey", "/src/images/sport_26.png", 46.0),
                            (27, "Rain canceled finals", "/src/images/sport_27.png", 60.0),
                            (28, "Out of bounds by 1 inch", "/src/images/sport_28.png", 52.5),
                            (29, "Tripped on hurdle", "/src/images/sport_29.png", 70.5),
                            (30, "Cracked racket", "/src/images/sport_30.png", 56.5),
                            (31, "Sprained wrist in gym", "/src/images/sport_31.png", 62.0),
                            (32, "Teammate never passed", "/src/images/sport_32.png", 53.0),
                            (33, "Crowd booed", "/src/images/sport_33.png", 44.0),
                            (34, "Fell off climbing wall", "/src/images/sport_34.png", 75.0),
                            (35, "Torn swim cap", "/src/images/sport_35.png", 42.0),
                            (36, "Snapped shoelace", "/src/images/sport_36.png", 38.0),
                            (37, "Passed bottle to rival", "/src/images/sport_37.png", 36.0),
                            (38, "Landed badly on vault", "/src/images/sport_38.png", 71.0),
                            (39, "Missed game due to traffic", "/src/images/sport_39.png", 68.0),
                            (40, "Ref missed your point", "/src/images/sport_40.png", 66.5),
                            (41, "Dropped the baton", "/src/images/sport_41.png", 79.0),
                            (42, "Scoreboard glitched", "/src/images/sport_42.png", 43.0),
                            (43, "Played injured full game", "/src/images/sport_43.png", 86.0),
                            (44, "Mocked by opponents", "/src/images/sport_44.png", 40.0),
                            (45, "Media misquoted", "/src/images/sport_45.png", 29.5),
                            (46, "Subbed out early", "/src/images/sport_46.png", 37.0),
                            (47, "Forgot routine mid-set", "/src/images/sport_47.png", 54.0),
                            (48, "Goggles broke", "/src/images/sport_48.png", 61.0),
                            (49, "Threw bat by accident", "/src/images/sport_49.png", 55.5),
                            (50, "Ran wrong relay route", "/src/images/sport_50.png", 73.5),
                            (51, "Wind blew discus away", "/src/images/sport_51.png", 57.5),
                            (52, "Coach gave wrong strategy", "/src/images/sport_52.png", 62.5),
                            (53, "Collision with teammate", "/src/images/sport_53.png", 63.5),
                            (54, "Disqualified for uniform", "/src/images/sport_54.png", 59.5),
                            (55, "Ball deflected by bird", "/src/images/sport_55.png", 39.5),
                            (56, "Cleat tore during sprint", "/src/images/sport_56.png", 49.5),
                            (57, "Got sunstroke midgame", "/src/images/sport_57.png", 87.0),
                            (58, "Slipped on wet court", "/src/images/sport_58.png", 48.5),
                            (59, "Umpire reversed decision", "/src/images/sport_59.png", 67.0),
                            (60, "Muscle spasm during lift", "/src/images/sport_60.png", 71.5),
                            (61, "Water bottle empty midrace", "/src/images/sport_61.png", 35.0),
                            (62, "Wrong lane in track", "/src/images/sport_62.png", 69.5),
                            (63, "Referee biased", "/src/images/sport_63.png", 85.0),
                            (64, "Missed weigh-in time", "/src/images/sport_64.png", 58.0),
                            (65, "Net snapped during serve", "/src/images/sport_65.png", 47.0),
                            (66, "Unlaced skate mid-show", "/src/images/sport_66.png", 41.0),
                            (67, "Helmet fell off", "/src/images/sport_67.png", 55.0),
                            (68, "Slipped during cheer jump", "/src/images/sport_68.png", 51.0),
                            (69, "Wristband covered sensor", "/src/images/sport_69.png", 46.5),
                            (70, "Timing chip failed", "/src/images/sport_70.png", 92.0);`

const db = new sqlite.Database("stuff_happens.sqlite", (err) => {
    if (err !== null) {
        console.log("Error creating the database");
        return;
    }

    console.log("\nDatabase created/opened successfully");

    setupDatabase();
});

async function runQuery(sqlQuery) {
    return new Promise((resolve, reject) => {
        db.run(sqlQuery, (err) => {
            if (err) reject(err);
            else resolve();
        });
    });
}

async function setupDatabase() {
    try {
        await runQuery(createCardTable);
        await runQuery(createUserTable);
        await runQuery(createGameTable);
        await runQuery(createGameCardTable);
        await runQuery(insertCards);
        console.log("Database setup completed successfully");

    } catch (err) {
        console.error("Error during setup:", err);
    }
}

export default db;