const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
require("dotenv").config();

const { profile, seedProjects } = require("./data/siteData");
const Project = require("./models/Project");
const Message = require("./models/Message");

const app = express();
const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGODB_URI;
const staticDirectory = path.join(__dirname, "public");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(staticDirectory));

const fallbackProjects = seedProjects.map((project) => ({ ...project }));
const fallbackMessages = [];

async function seedDatabase() {
  const existingProjectCount = await Project.countDocuments();

  if (existingProjectCount === 0) {
    await Project.insertMany(seedProjects);
  }
}

async function connectDatabase() {
  if (!mongoUri) {
    console.warn(
      "MONGODB_URI is not set. The app will use seed project data and in-memory contact storage.",
    );
    return false;
  }

  try {
    await mongoose.connect(mongoUri);
    await seedDatabase();
    console.log("Connected to MongoDB");
    return true;
  } catch (error) {
    console.warn(`MongoDB connection failed: ${error.message}`);
    return false;
  }
}

function getProjectSource() {
  return mongoose.connection.readyState === 1 ? "database" : "fallback";
}

app.get("/api/health", (request, response) => {
  response.json({
    status: "ok",
    database: getProjectSource(),
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/profile", (request, response) => {
  response.json(profile);
});

app.get("/api/projects", async (request, response) => {
  if (mongoose.connection.readyState === 1) {
    const projects = await Project.find().sort({
      featured: -1,
      order: 1,
      createdAt: -1,
    });
    response.json(projects);
    return;
  }

  response.json(fallbackProjects);
});

app.get("/api/stats", async (request, response) => {
  if (mongoose.connection.readyState === 1) {
    const projectCount = await Project.countDocuments();
    const messageCount = await Message.countDocuments();

    response.json({
      projectCount,
      messageCount,
      featuredProjects: await Project.countDocuments({ featured: true }),
    });
    return;
  }

  response.json({
    projectCount: fallbackProjects.length,
    messageCount: fallbackMessages.length,
    featuredProjects: fallbackProjects.filter((project) => project.featured)
      .length,
  });
});

app.post("/api/messages", async (request, response) => {
  const { name, email, message } = request.body;

  if (!name || !email || !message) {
    response.status(400).json({
      error: "Name, email, and message are required.",
    });
    return;
  }

  if (mongoose.connection.readyState === 1) {
    const createdMessage = await Message.create({ name, email, message });

    response.status(201).json({
      message: "Thanks for reaching out. Your message has been saved.",
      id: createdMessage._id,
    });
    return;
  }

  fallbackMessages.push({
    name,
    email,
    message,
    createdAt: new Date().toISOString(),
  });

  response.status(201).json({
    message:
      "Thanks for reaching out. Your message has been stored locally because MongoDB is not configured.",
  });
});

app.get("*", (request, response) => {
  response.sendFile(path.join(staticDirectory, "index.html"));
});

async function startServer() {
  await connectDatabase();

  app.listen(port, () => {
    console.log(`Portfolio server running on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start the server:", error);
  process.exit(1);
});
