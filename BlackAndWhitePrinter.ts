class Printer {
    print(): void {
        console.log("Printing document.");
    }
}

class ColorPrinter extends Printer {
    print(): void {
        console.log("Printing in color.");
    }
}

class BlackAndWhitePrinter extends Printer {
    print(): void {
        console.log("Printing in black and white.");
    }
}

const color = new ColorPrinter();
const blackWhite = new BlackAndWhitePrinter();

color.print();
blackWhite.print();