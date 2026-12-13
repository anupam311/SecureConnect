import { EventEmitter } from "events";

const appEvents = new EventEmitter();

appEvents.on("userRegistered", (username) => {
    console.log(`EVENT: New user registered - ${username}`);
});

appEvents.on("noteCreated", (title, username) => {
    console.log(`EVENT: "${title}" was created by ${username}`);
});

appEvents.on("chatMessage", (username, message) => {
    console.log(`EVENT: Chat message from ${username}: ${message}`);
});

export default appEvents;