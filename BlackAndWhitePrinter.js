"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Printer {
    print() {
        console.log("Printing document.");
    }
}
class ColorPrinter extends Printer {
    print() {
        console.log("Printing in color.");
    }
}
class BlackAndWhitePrinter extends Printer {
    print() {
        console.log("Printing in black and white.");
    }
}
const color = new ColorPrinter();
const blackWhite = new BlackAndWhitePrinter();
color.print();
blackWhite.print();
//# sourceMappingURL=BlackAndWhitePrinter.js.map