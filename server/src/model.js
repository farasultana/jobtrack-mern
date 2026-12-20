import mongoose from 'mongoose';
import { STATUSES, MAX_LENGTHS } from './validation.js';

const applicationSchema = new mongoose.Schema({
  company: { type: String, required: true, trim: true, maxlength: MAX_LENGTHS.company },
  role: { type: String, required: true, trim: true, maxlength: MAX_LENGTHS.role },
  location: { type: String, trim: true, maxlength: MAX_LENGTHS.location, default: '' },
  status: { type: String, enum: STATUSES, default: 'Applied', required: true },
  appliedDate: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
  notes: { type: String, trim: true, maxlength: MAX_LENGTHS.notes, default: '' }
}, { timestamps: true, versionKey: false });

export const Application = mongoose.model('Application', applicationSchema);

export const mongoRepository = {
  list: () => Application.find().sort({ appliedDate: -1, createdAt: -1 }).lean(),
  create: (data) => Application.create(data),
  update: (id, data) => Application.findByIdAndUpdate(id, data, {
    new: true, runValidators: true
  }).lean(),
  remove: (id) => Application.findByIdAndDelete(id).lean()
};
