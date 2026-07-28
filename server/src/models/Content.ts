import mongoose, { Schema, Document } from 'mongoose';

export interface ISocialLink {
  platform: string;
  url: string;
}

export interface IContent extends Document {
  heroTitle: string;
  heroSubtitle: string;
  heroCtaText: string;
  aboutTitle: string;
  aboutBody: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  socialLinks: ISocialLink[];
}

const socialLinkSchema = new Schema<ISocialLink>(
  {
    platform: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const contentSchema = new Schema<IContent>(
  {
    heroTitle: { type: String, required: true, trim: true },
    heroSubtitle: { type: String, required: true, trim: true },
    heroCtaText: { type: String, required: true, trim: true },
    aboutTitle: { type: String, required: true, trim: true },
    aboutBody: { type: String, required: true, trim: true },
    contactEmail: { type: String, required: true, trim: true },
    contactPhone: { type: String, required: true, trim: true },
    contactAddress: { type: String, required: true, trim: true },
    socialLinks: { type: [socialLinkSchema], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model<IContent>('Content', contentSchema);
