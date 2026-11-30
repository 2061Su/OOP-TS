"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PasswordManager {
    password;
    constructor(password) {
        this.password = password;
    }
    checkPassword(input) {
        return this.password === input;
    }
}
const manager = new PasswordManager("12345");
console.log(manager.checkPassword("12345"));
//# sourceMappingURL=PasswordManagerClass.js.map