import mongoose from 'mongoose';

const modeSchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: [
        'Open to Work', 
        'Working', 
        'Project', 
        'Hibernation', 
        'Learning',
        'Creative',
        'Available',
        'Busy',
        'Focus Mode',
        'Idle'
      ],
      default: 'Idle',
      required: true,
    },
    message: {
      type: String,
      default: '',
    },
    updatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Mode = mongoose.models.Mode || mongoose.model('Mode', modeSchema);
export default Mode;