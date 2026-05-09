# Smart RRB Mock Test Platform

A starter full-stack scaffold for an RRB Group D mock test app with JWT auth, timed exams, monitoring events, a MongoDB-backed data layer, and an admin dashboard.

## What is included

- Student registration and login with JWT
- Timed mock test flow with next, previous, and mark-for-review actions
- Monitoring hooks for tab switching, fullscreen enforcement, copy/paste blocking, right-click blocking, and camera-based face checks
- Admin APIs for questions, results, and cheating logs
- MongoDB collections for users, paper archives, attempts, and cheating logs

## Folder layout

- `client/` React app
- `server/` Express API
- `server/src/db/mongo.js` MongoDB connection helper
- `server/src/models/store.js` MongoDB repository with seeded 2016-2025 paper archives

## Ethics and consent

The demo UI should always show that the camera is being used for monitoring and should request user permission before any camera access.

## Next steps

1. Run `npm install` inside `client/` and `server/`.
2. Start a MongoDB server locally or point `MONGODB_URI` to your MongoDB instance.
3. If you have licensed past-paper JSON data, import it into the `papers` collection to replace the seeded practice archive.
4. Place face-api.js model files in `client/public/models`.
5. Start both apps and connect the frontend to the backend endpoints.
