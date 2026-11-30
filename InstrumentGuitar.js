"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Instrument {
    play() {
        console.log("Playing instrument.");
    }
}
class Guitar extends Instrument {
    play() {
        console.log("Playing guitar.");
    }
}
class Piano extends Instrument {
    play() {
        console.log("Playing piano.");
    }
}
class Drum extends Instrument {
    play() {
        console.log("Playing drum.");
    }
}
const guitar = new Guitar();
const piano = new Piano();
const drum = new Drum();
guitar.play();
piano.play();
drum.play();
//# sourceMappingURL=InstrumentGuitar.js.map