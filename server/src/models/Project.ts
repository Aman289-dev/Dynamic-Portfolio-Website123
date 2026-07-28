import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  tags: string[];
  link: string;
  featured: boolean;
  order: number;
}

const projectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    imageUrl: { type: String, required: true, trim: true },
    tags: { type: [String], default: [] },
    link: { type: String, required: true, trim: true },
    featured: { type: Boolean, default: false },
    order: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model<IProject>('Project', projectSchema);
