import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import College from '../models/College.js';
import User from '../models/User.js';
import Opportunity from '../models/Opportunity.js';

dotenv.config();

const PASSWORD = 'password123';

const LPU = {
  name: 'Lovely Professional University',
  city: 'Phagwara',
  state: 'Punjab',
};

const dummyUsers = [
  {
    email: 'student1@lpu.test',
    fullName: 'Rahul Sharma',
    role: 'student',
    course: 'B.Tech CSE',
    graduationYear: 2026,
    bio: 'Final year CSE student at LPU. Interested in web dev and internships.',
    skills: ['React', 'Node.js', 'JavaScript'],
  },
  {
    email: 'student2@lpu.test',
    fullName: 'Priya Singh',
    role: 'student',
    course: 'B.Tech CSE',
    graduationYear: 2027,
    bio: 'Second year student at LPU. Love coding and connecting with seniors.',
    skills: ['Python', 'HTML', 'CSS'],
  },
  {
    email: 'student3@lpu.test',
    fullName: 'Arjun Verma',
    role: 'student',
    course: 'B.Tech ECE',
    graduationYear: 2026,
    bio: 'ECE student passionate about IoT and embedded systems.',
    skills: ['C++', 'Arduino', 'Python'],
  },
  {
    email: 'student4@lpu.test',
    fullName: 'Sneha Kapoor',
    role: 'student',
    course: 'B.Tech CSE',
    graduationYear: 2025,
    bio: 'Aspiring UI/UX designer. Open to freelance and internship roles.',
    skills: ['Figma', 'Adobe XD', 'CSS'],
  },
  {
    email: 'student5@lpu.test',
    fullName: 'Amit Patel',
    role: 'student',
    course: 'B.Tech Mechanical',
    graduationYear: 2027,
    bio: 'Mechanical engineering student exploring product design roles.',
    skills: ['AutoCAD', 'SolidWorks', 'MATLAB'],
  },
  {
    email: 'student6@lpu.test',
    fullName: 'Kavya Reddy',
    role: 'student',
    course: 'MBA',
    graduationYear: 2026,
    bio: 'MBA student focused on marketing and business development.',
    skills: ['Marketing', 'Excel', 'Communication'],
  },
  {
    email: 'student7@lpu.test',
    fullName: 'Rohan Gill',
    role: 'student',
    course: 'B.Tech IT',
    graduationYear: 2028,
    bio: 'First year IT student learning full stack development.',
    skills: ['Java', 'SQL', 'Git'],
  },
  {
    email: 'alumni1@lpu.test',
    fullName: 'Vikram Mehta',
    role: 'alumni',
    course: 'B.Tech CSE',
    graduationYear: 2020,
    bio: 'Software engineer at a product company. Happy to mentor LPU juniors.',
    skills: ['React', 'AWS', 'System Design'],
    linkedinUrl: 'https://linkedin.com/in/vikrammehta',
  },
  {
    email: 'alumni2@lpu.test',
    fullName: 'Ananya Joshi',
    role: 'alumni',
    course: 'B.Tech CSE',
    graduationYear: 2019,
    bio: 'Senior developer sharing job referrals and internship tips.',
    skills: ['Node.js', 'MongoDB', 'Docker'],
    linkedinUrl: 'https://linkedin.com/in/ananyajoshi',
  },
];

const dummyOpportunities = [
  {
    title: 'Frontend Developer Intern',
    type: 'internship',
    company: 'Microsoft',
    description:
      'Join our team to build modern web interfaces using React and TypeScript. 6-month internship with mentorship from senior engineers.',
    location: 'Hyderabad',
    mode: 'hybrid',
    applicationLink: 'https://careers.microsoft.com',
    contactEmail: 'careers@microsoft.com',
    deadline: '2026-08-15',
    stipend: '₹40,000/month',
    postedByEmail: 'alumni1@lpu.test',
  },
  {
    title: 'Data Analyst Intern',
    type: 'internship',
    company: 'Flipkart',
    description:
      'Work with the analytics team on user behavior data. Knowledge of Python, SQL, and Excel required.',
    location: 'Bangalore',
    mode: 'onsite',
    applicationLink: 'https://flipkartcareers.com',
    contactEmail: '',
    deadline: '2026-07-30',
    stipend: '₹35,000/month',
    postedByEmail: 'alumni2@lpu.test',
  },
  {
    title: 'Campus Ambassador',
    type: 'other',
    company: 'Swiggy',
    description:
      'Represent Swiggy on LPU campus. Organize events, promote the brand, and earn rewards. Flexible hours.',
    location: 'Phagwara',
    mode: 'onsite',
    applicationLink: '',
    contactEmail: 'campus@swiggy.com',
    deadline: '2026-06-30',
    stipend: '₹10,000/month + perks',
    postedByEmail: 'student3@lpu.test',
  },
  {
    title: 'Full Stack Developer',
    type: 'job',
    company: 'TechNova Solutions',
    description:
      'Startup hiring full stack developers. MERN stack experience preferred. 1-2 years experience or strong projects.',
    location: 'Remote',
    mode: 'remote',
    applicationLink: 'https://technova.jobs/apply',
    contactEmail: 'hr@technova.com',
    deadline: '2026-09-01',
    stipend: '₹8-12 LPA',
    postedByEmail: 'alumni2@lpu.test',
  },
  {
    title: 'UI/UX Design Freelance',
    type: 'freelance',
    company: 'DesignHub',
    description:
      'Freelance project: redesign a mobile app for a fintech client. Portfolio required. 4-week timeline.',
    location: 'Remote',
    mode: 'remote',
    applicationLink: '',
    contactEmail: 'projects@designhub.com',
    deadline: '2026-07-15',
    stipend: '₹25,000/project',
    postedByEmail: 'student4@lpu.test',
  },
  {
    title: 'Java Developer Trainee',
    type: 'job',
    company: 'TCS',
    description:
      'TCS Ninja hiring for Java developer trainee role. B.Tech graduates eligible. Training provided.',
    location: 'Pune',
    mode: 'onsite',
    applicationLink: 'https://tcs.com/careers',
    contactEmail: '',
    deadline: '2026-08-01',
    stipend: '₹3.6 LPA',
    postedByEmail: 'alumni1@lpu.test',
  },
  {
    title: 'Python Backend Intern',
    type: 'internship',
    company: 'Amazon',
    description:
      'Backend intern role working on microservices with Python and Django. Strong DSA fundamentals required.',
    location: 'Chennai',
    mode: 'hybrid',
    applicationLink: 'https://amazon.jobs',
    contactEmail: 'intern@amazon.com',
    deadline: '2026-07-20',
    stipend: '₹50,000/month',
    postedByEmail: 'student5@lpu.test',
  },
  {
    title: 'Digital Marketing Intern',
    type: 'internship',
    company: 'Zomato',
    description:
      'Support social media campaigns and content strategy. Great for MBA and marketing students.',
    location: 'Gurgaon',
    mode: 'hybrid',
    applicationLink: '',
    contactEmail: 'marketing@zomato.com',
    deadline: '2026-06-25',
    stipend: '₹20,000/month',
    postedByEmail: 'student6@lpu.test',
  },
  {
    title: 'React Native App Developer',
    type: 'freelance',
    company: 'AppCraft Studio',
    description:
      'Build a cross-platform student networking app. React Native experience needed. 2-month contract.',
    location: 'Remote',
    mode: 'remote',
    applicationLink: 'https://appcraft.dev/hiring',
    contactEmail: 'hello@appcraft.dev',
    deadline: '2026-08-10',
    stipend: '₹40,000 total',
    postedByEmail: 'student1@lpu.test',
  },
  {
    title: 'Machine Learning Research Intern',
    type: 'internship',
    company: 'IIT Research Lab',
    description:
      'Research internship in NLP and computer vision. Python, TensorFlow, and research paper reading skills.',
    location: 'Jalandhar',
    mode: 'onsite',
    applicationLink: '',
    contactEmail: 'research@iitlab.edu',
    deadline: '2026-07-05',
    stipend: '₹15,000/month',
    postedByEmail: 'student7@lpu.test',
  },
];

const seedLpuData = async () => {
  await connectDB();

  let college = await College.findOne({ name: LPU.name });
  if (!college) {
    college = await College.create(LPU);
    console.log('✓ College created: Lovely Professional University');
  } else {
    console.log('✓ College exists: Lovely Professional University');
  }

  const userMap = {};

  for (const u of dummyUsers) {
    let user = await User.findOne({ email: u.email });

    if (user) {
      console.log(`  Skipped user (exists): ${u.email}`);
    } else {
      user = await User.create({
        ...u,
        password: PASSWORD,
        college: college._id,
        onboardingComplete: true,
      });
      console.log(`  Created user: ${u.fullName} (${u.email})`);
    }

    userMap[u.email] = user;
  }

  let oppCreated = 0;
  let oppSkipped = 0;

  for (const opp of dummyOpportunities) {
    const poster = userMap[opp.postedByEmail];
    if (!poster) {
      console.log(`  Skipped opportunity (no user): ${opp.title}`);
      continue;
    }

    const exists = await Opportunity.findOne({
      title: opp.title,
      company: opp.company,
      postedBy: poster._id,
    });

    if (exists) {
      oppSkipped++;
      continue;
    }

    const { postedByEmail, deadline, ...oppData } = opp;

    await Opportunity.create({
      ...oppData,
      deadline: deadline ? new Date(deadline) : undefined,
      postedBy: poster._id,
      college: college._id,
    });

    oppCreated++;
    console.log(`  Created opportunity: ${opp.title} — ${opp.company}`);
  }

  const totalUsers = await User.countDocuments({ college: college._id });
  const totalOpps = await Opportunity.countDocuments({ college: college._id });

  console.log('\n========================================');
  console.log('LPU Dummy Data Summary');
  console.log('========================================');
  console.log(`Users at LPU:         ${totalUsers}`);
  console.log(`Opportunities at LPU: ${totalOpps}`);
  console.log(`New users this run:   ${dummyUsers.length}`);
  console.log(`New opps this run:    ${oppCreated} (${oppSkipped} skipped)`);
  console.log('\n--- Login (all use same password) ---');
  console.log(`Password: ${PASSWORD}`);
  console.log('\nStudents:');
  dummyUsers
    .filter((u) => u.role === 'student')
    .forEach((u) => console.log(`  ${u.email}  →  ${u.fullName}`));
  console.log('\nAlumni:');
  dummyUsers
    .filter((u) => u.role === 'alumni')
    .forEach((u) => console.log(`  ${u.email}  →  ${u.fullName}`));
  console.log('========================================\n');

  await mongoose.disconnect();
};

seedLpuData().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
