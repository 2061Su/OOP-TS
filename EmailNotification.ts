class Notification {
    send(): void {
        console.log("Sending notification.");
    }
}

class EmailNotification extends Notification {
    send(): void {
        console.log("Sending email notification.");
    }
}

class SMSNotification extends Notification {
    send(): void {
        console.log("Sending SMS notification.");
    }
}

const email = new EmailNotification();
const sms = new SMSNotification();

email.send();
sms.send();