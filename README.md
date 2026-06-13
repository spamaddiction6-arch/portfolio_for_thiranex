# Personal Portfolio Website

A full-stack personal portfolio built with HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.

## Features

- Responsive hero, about, projects, skills, timeline, and contact sections
- Express API that serves portfolio content and stores contact messages
- MongoDB-backed project data with a seed fallback for local development
- Deployment-ready configuration for Heroku

## Project Structure

- `public/` static frontend assets
- `data/` reusable profile and seed content
- `models/` MongoDB schemas
- `server.js` Express API and static file server

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file from `.env.example` and add your MongoDB Atlas URI.

3. Start the app:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000`.

## API Endpoints

- `GET /api/health`
- `GET /api/profile`
- `GET /api/projects`
- `GET /api/stats`
- `POST /api/messages`

## Deploying to Heroku

1. Create a MongoDB Atlas database and copy the connection string into Heroku config vars as `MONGODB_URI`.
2. Create a Heroku app.
3. Push this repository to Heroku.
4. Make sure the app starts with `npm start`.

Example commands:

```bash
heroku create your-portfolio-app
heroku config:set MONGODB_URI="your-atlas-connection-string"
git push heroku main
```

## Customizing Content

Update the profile and seed projects in `data/siteData.js`, then restart the server. If MongoDB is connected, the project collection will be seeded automatically the first time the app runs.
