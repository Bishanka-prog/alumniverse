import mongoose from 'mongoose';

const opportunitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['internship', 'job', 'freelance', 'other'],
      required: true,
    },
    company: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    location: { type: String, required: true },
    mode: {
      type: String,
      enum: ['remote', 'onsite', 'hybrid'],
      required: true,
    },
    applicationLink: { type: String, default: '' },
    contactEmail: { type: String, default: '' },
    deadline: { type: Date },
    stipend: { type: String, default: '' },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    college: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'College',
      required: true,
    },
  },
  { timestamps: true }
);

const Opportunity = mongoose.model('Opportunity', opportunitySchema);
export default Opportunity;
