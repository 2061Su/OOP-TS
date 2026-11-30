"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Game {
}
class FootballGame extends Game {
    start() {
        console.log("Football game started.");
    }
}
class CricketGame extends Game {
    start() {
        console.log("Cricket game started.");
    }
}
const football = new FootballGame();
const cricket = new CricketGame();
football.start();
cricket.start();
//# sourceMappingURL=FootballGame.js.map