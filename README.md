# Secure Connect and Communication Platform

Backend-only implementation for Web Dev III Lab 4.

## Requirements
- Node.js
- MongoDB running locally
- Postman (for API testing)

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env`.
3. Set `MONGO_URI` and a private `JWT_SECRET` in `.env`.
4. Start the server:
   ```bash
   npm run dev
   ```

Server: `http://localhost:5000`

## API routes

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| POST | `/api/auth/signup` | Register user | No |
| POST | `/api/auth/login` | Login and receive JWT | No |
| GET | `/api/auth/profile` | Get logged-in user's profile | Bearer token |
| POST | `/api/notes` | Create note | Bearer token |
| GET | `/api/notes` | Get own notes | Bearer token |
| GET | `/api/notes/:id` | Get one own note | Bearer token |
| PUT | `/api/notes/:id` | Update own note | Bearer token |
| DELETE | `/api/notes/:id` | Delete own note | Bearer token |
| GET | `/api/admin/users` | List users (admin only) | Admin Bearer token |

## Signup example
`POST /api/auth/signup`
```json
{
  "username": "victor",
  "email": "victor@example.com",
  "password": "123456"
}
```

## Login example
`POST /api/auth/login`
```json
{
  "email": "victor@example.com",
  "password": "123456"
}
```
Copy the returned token. For protected routes, set the request header:
`Authorization: Bearer YOUR_TOKEN`

## Notes example
`POST /api/notes`
```json
{
  "title": "My First Note",
  "content": "This is my first note."
}
```

## Socket.IO chat
Connect a Socket.IO client to `http://localhost:5000` and provide the JWT:
```javascript
const socket = io("http://localhost:5000", {
    auth: { token: "YOUR_JWT_TOKEN" }
});
```
Send a message:
```javascript
socket.emit("chatMessage", { message: "Hello everyone" });
```
Listen for messages:
```javascript
socket.on("newMessage", (data) => console.log(data));
```
All authenticated clients join the `general` room. Messages are saved in MongoDB.

## Admin role
Public signup always creates a normal `user` account. To test the admin-only route, promote a user manually in MongoDB Compass or mongosh:
```javascript
<<<<<<< HEAD
use BTechSecAUnit4
=======
use BCASecAUnit4
>>>>>>> 4f1ef9befffd5d38b529d5eaa99676b535596909
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```
Log in again to receive a token, then call `GET /api/admin/users`.

## EventEmitter
The application logs `userRegistered`, `noteCreated`, and `chatMessage` events in the server console.

## Notes
- Passwords are hashed with bcrypt before storage.
- JWTs are required for protected HTTP routes and Socket.IO connections.
- Users can only read, update, or delete their own notes.
- Do not commit `.env` or share your JWT secret.
