"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Notification {
    send() {
        console.log("Sending notification.");
    }
}
class EmailNotification extends Notification {
    send() {
        console.log("Sending email notification.");
    }
}
class SMSNotification extends Notification {
    send() {
        console.log("Sending SMS notification.");
    }
}
const email = new EmailNotification();
const sms = new SMSNotification();
email.send();
sms.send();
//# sourceMappingURL=EmailNotification.js.map