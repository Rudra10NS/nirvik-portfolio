import mongoose from 'mongoose';

const modeSchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: ['Working', 'Project', 'Hibernation', 'Idle'],
      default: 'Idle',
      required: true,
    },
    updatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Mode = mongoose.models.Mode || mongoose.model('Mode', modeSchema);
export default Mode;


