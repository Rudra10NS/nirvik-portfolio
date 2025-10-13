import Message from '../models/Message.js';

export async function createMessage(req, res) {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const created = await Message.create({ name, email, subject, message });
    return res.status(201).json({ message: 'Message received', data: created });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to save message' });
  }
}

export async function listMessages(req, res) {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    return res.json(messages);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch messages' });
  }
}


