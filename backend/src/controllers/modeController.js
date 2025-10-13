import Mode from '../models/Mode.js';

// Get current mode
export const getMode = async (req, res) => {
  try {
    const latestMode = await Mode.findOne().sort({ createdAt: -1 });
    
    if (!latestMode) {
      // Create default mode if none exists
      const defaultMode = new Mode({ 
        status: 'Idle',
        message: 'Currently available for discussions'
      });
      await defaultMode.save();
      return res.json({ 
        status: 'Idle',
        message: 'Currently available for discussions'
      });
    }
    
    res.json({ 
      status: latestMode.status,
      message: latestMode.message,
      updatedAt: latestMode.updatedAt 
    });
  } catch (error) {
    console.error('Error fetching mode:', error);
    res.status(500).json({ error: 'Failed to fetch mode' });
  }
};

// Set new mode
export const setMode = async (req, res) => {
  try {
    const { status, message } = req.body;
    
    const validStatuses = [
      'Open to Work', 'Working', 'Project', 'Hibernation', 
      'Learning', 'Creative', 'Available', 'Busy', 
      'Focus Mode', 'Idle'
    ];
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    // Create new mode entry
    const newMode = new Mode({ status, message });
    await newMode.save();
    
    res.json({ 
      success: true, 
      status: newMode.status,
      message: newMode.message,
      updatedAt: newMode.updatedAt 
    });
  } catch (error) {
    console.error('Error updating mode:', error);
    res.status(500).json({ error: 'Failed to update mode' });
  }
};