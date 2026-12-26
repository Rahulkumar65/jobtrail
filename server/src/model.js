import mongoose from 'mongoose';

export const STATUSES = ['applied', 'interview', 'offer', 'rejected'];

const schema = new mongoose.Schema({
  company: { type: String, required: [true, 'Company is required'], trim: true, maxlength: 80 },
  role: { type: String, required: [true, 'Role is required'], trim: true, maxlength: 80 },
  status:{ type: String, enum: STATUSES, default: 'applied', required: true },
  followUpDate: { type: Date, default: null },
  notes: { type: String, trim: true, maxlength: 500, default: '' },
}, { timestamps: true });

export default mongoose.model('Application', schema);
