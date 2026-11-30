"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Admin {
    username;
    email;
    role;
    constructor(username, email, role) {
        this.username = username;
        this.email = email;
        this.role = role;
    }
    displayDetails() {
        console.log("Username: " + this.username);
        console.log("Email: " + this.email);
        console.log("Role: " + this.role);
    }
}
const admin = new Admin("sumit123", "sumit@gmail.com", "Administrator");
admin.displayDetails();
//# sourceMappingURL=UserInterface.js.map