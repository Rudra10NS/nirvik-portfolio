import mongoose from 'mongoose';

const detailSchema = new mongoose.Schema({
  content: { type: String, required: true }
});

const projectSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    image: { type: String, default: '' },
    links: [{ type: String }],
    tags: [{ type: String }],
    details: {
      type: Map,
      of: detailSchema,
      default: {}
    }
  },
  { 
    timestamps: true,
    _id: false
  }
);

const Project = mongoose.models.Project || mongoose.model('Project', projectSchema);
export default Project;