import Mode from '../models/Mode.js';

export async function getMode(req, res) {
  try {
    const mode = await Mode.findOne().sort({ updatedAt: -1 });
    return res.json(mode || { status: 'Idle', updatedAt: new Date() });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch mode' });
  }
}

export async function setMode(req, res) {
  try {
    const { status } = req.body;
    const allowed = ['Working', 'Project', 'Hibernation', 'Idle'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const updated = await Mode.create({ status, updatedAt: new Date() });
    return res.status(201).json(updated);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to set mode' });
  }
}


