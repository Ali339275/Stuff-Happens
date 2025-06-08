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
                    (1, "Pulled a hamstring during warm-up", "/src/images/sport_1.png", 5.0),
                    (2, "Dropped the winning catch", "/src/images/sport_2.png", 6.5),
                    (3, "Missed an open goal", "/src/images/sport_3.png", 7.0),
                    (4, "Twisted ankle off the court", "/src/images/sport_4.png", 8.0),
                    (5, "Tore ACL in training", "/src/images/sport_5.png", 9.0),
                    (6, "Forgot gear for tournament", "/src/images/sport_6.png", 9.5),
                    (7, "Knocked out in first round", "/src/images/sport_7.png", 10.0),
                    (8, "Cramped mid-marathon", "/src/images/sport_8.png", 11.0),
                    (9, "Fell at the finish line", "/src/images/sport_9.png", 12.5),
                    (10, "Hit in the face by a ball", "/src/images/sport_10.png", 13.5),
                    (11, "Benched the entire season", "/src/images/sport_11.png", 18.5),
                    (12, "Wrong shoes on match day", "/src/images/sport_12.png", 19.0),
                    (13, "Disqualified for false start", "/src/images/sport_13.png", 21.5),
                    (14, "Lost by 0.01 seconds", "/src/images/sport_14.png", 22.5),
                    (15, "Missed the match arriving late", "/src/images/sport_15.png", 25.5),
                    (16, "Disqualified on doping suspicion", "/src/images/sport_16.png", 27.5),
                    (17, "Threw up during race", "/src/images/sport_17.png", 28.0),
                    (18, "Opponent no-showed", "/src/images/sport_18.png", 29.0),
                    (19, "Bike tire burst mid-race", "/src/images/sport_19.png", 30.0),
                    (20, "Scored an own goal", "/src/images/sport_20.png", 30.5),
                    (21, "Choked under pressure", "/src/images/sport_21.png", 32.0),
                    (22, "Unfair red card", "/src/images/sport_22.png", 32.5),
                    (23, "No warm-up start", "/src/images/sport_23.png", 34.5),
                    (24, "Pulled muscle lifting", "/src/images/sport_24.png", 35.0),
                    (25, "Coach forgot your name", "/src/images/sport_25.png", 35.5),
                    (26, "Lost team jersey", "/src/images/sport_26.png", 36.5),
                    (27, "Rain canceled finals", "/src/images/sport_27.png", 38.0),
                    (28, "Out of bounds by 1 inch", "/src/images/sport_28.png", 38.5),
                    (29, "Tripped on hurdle", "/src/images/sport_29.png", 41.0),
                    (30, "Cracked racket", "/src/images/sport_30.png", 42.5),
                    (31, "Sprained wrist in gym", "/src/images/sport_31.png", 46.0),
                    (32, "Teammate never passed", "/src/images/sport_32.png", 47.0),
                    (33, "Crowd booed", "/src/images/sport_33.png", 47.5),
                    (34, "Fell off climbing wall", "/src/images/sport_34.png", 48.0),
                    (35, "Torn swim cap", "/src/images/sport_35.png", 49.5),
                    (36, "Snapped shoelace", "/src/images/sport_36.png", 51.5),
                    (37, "Passed bottle to rival", "/src/images/sport_37.png", 52.0),
                    (38, "Landed badly on vault", "/src/images/sport_38.png", 55.5),
                    (39, "Missed game due to traffic", "/src/images/sport_39.png", 59.0),
                    (40, "Ref missed your point", "/src/images/sport_40.png", 59.5),
                    (41, "Dropped the baton", "/src/images/sport_41.png", 60.0),
                    (42, "Scoreboard glitched", "/src/images/sport_42.png", 64.0),
                    (43, "Played injured full game", "/src/images/sport_43.png", 64.5),
                    (44, "Mocked by opponents", "/src/images/sport_44.png", 66.0),
                    (45, "Media misquoted", "/src/images/sport_45.png", 69.0),
                    (46, "Subbed out early", "/src/images/sport_46.png", 69.5),
                    (47, "Forgot routine mid-set", "/src/images/sport_47.png", 71.5),
                    (48, "Goggles broke", "/src/images/sport_48.png", 72.0),
                    (49, "Threw bat by accident", "/src/images/sport_49.png", 73.5),
                    (50, "Ran wrong relay route", "/src/images/sport_50.png", 74.5),
                    (51, "Wind blew discus away", "/src/images/sport_51.png", 76.0),
                    (52, "Coach gave wrong strategy", "/src/images/sport_52.png", 77.5),
                    (53, "Collision with teammate", "/src/images/sport_53.png", 78.0),
                    (54, "Disqualified for uniform", "/src/images/sport_54.png", 78.5),
                    (55, "Ball deflected by bird", "/src/images/sport_55.png", 80.0),
                    (56, "Cleat tore during sprint", "/src/images/sport_56.png", 80.5),
                    (57, "Got sunstroke midgame", "/src/images/sport_57.png", 81.0),
                    (58, "Slipped on wet court", "/src/images/sport_58.png", 82.0),
                    (59, "Umpire reversed decision", "/src/images/sport_59.png", 83.5),
                    (60, "Muscle spasm during lift", "/src/images/sport_60.png", 85.5),
                    (61, "Water bottle empty midrace", "/src/images/sport_61.png", 86.5),
                    (62, "Wrong lane in track", "/src/images/sport_62.png", 87.0),
                    (63, "Referee biased", "/src/images/sport_63.png", 89.5),
                    (64, "Missed weigh-in time", "/src/images/sport_64.png", 90.5),
                    (65, "Net snapped during serve", "/src/images/sport_65.png", 91.0),
                    (66, "Unlaced skate mid-show", "/src/images/sport_66.png", 92.0),
                    (67, "Helmet fell off", "/src/images/sport_67.png", 94.5),
                    (68, "Slipped during cheer jump", "/src/images/sport_68.png", 98.0),
                    (69, "Wristband covered sensor", "/src/images/sport_69.png", 99.0),
                    (70, "Timing chip failed", "/src/images/sport_70.png", 100.0);`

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
        console.log("Cards Table Created Successfully");

        await runQuery(createUserTable);
        console.log("Users Table Created Successfully");

        await runQuery(createGameTable);
        console.log("Games Table Created Successfully");

        await runQuery(createGameCardTable);
        console.log("GameCards Table Created Successfully");

        await runQuery(insertCards);
        console.log("Cards added successfully");

    } catch (err) {
        console.error("Error during setup:", err);
    }
}

export default db;