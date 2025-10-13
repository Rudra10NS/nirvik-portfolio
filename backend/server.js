import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectToDatabase } from './src/db/connect.js';
import messagesRouter from './src/routes/messages.js';
import modeRouter from './src/routes/mode.js';
import projectsRouter from './src/routes/projects.js';
import blogRouter from './src/routes/blog.js';
import chatbotRouter from './src/routes/chatbot.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('MONGODB_URI is not set in .env');
  process.exit(1);
}

async function startServer() {
  try {
    await connectToDatabase(MONGODB_URI);

    app.get('/', (req, res) => {
      res.send('Server is running & DB connected!');
    });

    // API routes
    app.use('/api/messages', messagesRouter);
    app.use('/api/mode', modeRouter);
    app.use('/api/projects', projectsRouter);
    app.use('/api/blog', blogRouter);
    app.use('/api/chatbot', chatbotRouter);

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server due to DB connection error:', error);
    process.exit(1);
  }
}

startServer();


