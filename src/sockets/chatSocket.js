import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Message from "../models/Message.js";
import appEvents from "../events/eventEmitter.js";

export const chatSocket = (io) => {
    // Verify the JWT when a client connects to Socket.IO.
    io.use(async (socket, next) => {
        try {
            const token = socket.handshake.auth.token;

            if (!token) {
                return next(new Error("Authentication token required"));
            }

            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const user = await User.findById(decoded.id);

            if (!user) {
                return next(new Error("User not found"));
            }

            socket.user = user;
            next();
        } catch (error) {
            next(new Error("Invalid or expired token"));
        }
    });

    io.on("connection", (socket) => {
        console.log(`User connected: ${socket.user.username}`);

        socket.join("general");

        // Client sends: { message: "Hello everyone" }
        socket.on("chatMessage", async (data) => {
            try {
                if (!data.message || !data.message.trim()) {
                    return;
                }

                const savedMessage = await Message.create({
                    username: socket.user.username,
                    userId: socket.user._id,
                    room: "general",
                    message: data.message.trim()
                });

                const messageData = {
                    id: savedMessage._id,
                    username: savedMessage.username,
                    message: savedMessage.message,
                    room: savedMessage.room,
                    createdAt: savedMessage.createdAt
                };

                io.to("general").emit("newMessage", messageData);
                appEvents.emit("chatMessage", socket.user.username, savedMessage.message);
            } catch (error) {
                socket.emit("chatError", "Message could not be sent");
            }
        });

        socket.on("disconnect", () => {
            console.log(`User disconnected: ${socket.user.username}`);
        });
    });
};