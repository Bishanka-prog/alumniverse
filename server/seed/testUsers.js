import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import College from '../models/College.js';
import User from '../models/User.js';

dotenv.config();

const LPU = {
  name: 'Lovely Professional University',
  city: 'Phagwara',
  state: 'Punjab',
};

const testStudents = [
  {
    email: 'student1@lpu.test',
    password: 'password123',
    fullName: 'Rahul Sharma',
    role: 'student',
    course: 'B.Tech CSE',
    graduationYear: 2026,
    bio: 'Final year CSE student at LPU. Interested in web dev and internships.',
    skills: ['React', 'Node.js', 'JavaScript'],
    onboardingComplete: true,
  },
  {
    email: 'student2@lpu.test',
    password: 'password123',
    fullName: 'Priya Singh',
    role: 'student',
    course: 'B.Tech CSE',
    graduationYear: 2027,
    bio: 'Second year student at LPU. Love coding and connecting with seniors.',
    skills: ['Python', 'HTML', 'CSS'],
    onboardingComplete: true,
  },
];

const seedTestUsers = async () => {
  await connectDB();

  let college = await College.findOne({ name: LPU.name });
  if (!college) {
    college = await College.create(LPU);
    console.log('College added: Lovely Professional University');
  } else {
    console.log('College already exists: Lovely Professional University');
  }

  for (const student of testStudents) {
    const exists = await User.findOne({ email: student.email });
    if (exists) {
      console.log(`Skipped (already exists): ${student.email}`);
      continue;
    }

    await User.create({
      ...student,
      college: college._id,
    });
    console.log(`Created student: ${student.fullName} (${student.email})`);
  }

  console.log('\n--- Test Login ---');
  console.log('Email:    student1@lpu.test');
  console.log('Password: password123');
  console.log('');
  console.log('Email:    student2@lpu.test');
  console.log('Password: password123');
  console.log('\nBoth students are at Lovely Professional University (LPU).');

  await mongoose.disconnect();
};

seedTestUsers().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
