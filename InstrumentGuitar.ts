class Instrument {
    play(): void {
        console.log("Playing instrument.");
    }
}

class Guitar extends Instrument {
    play(): void {
        console.log("Playing guitar.");
    }
}

class Piano extends Instrument {
    play(): void {
        console.log("Playing piano.");
    }
}

class Drum extends Instrument {
    play(): void {
        console.log("Playing drum.");
    }
}

const guitar = new Guitar();
const piano = new Piano();
const drum = new Drum();

guitar.play();
piano.play();
drum.play();