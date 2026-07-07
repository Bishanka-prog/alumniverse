import mongoose from 'mongoose';

const collegeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    city: { type: String, default: '' },
    state: { type: String, default: '' },
  },
  { timestamps: true }
);

const College = mongoose.model('College', collegeSchema);
export default College;
