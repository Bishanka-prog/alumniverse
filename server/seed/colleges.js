import College from '../models/College.js';

const colleges = [
  { name: 'IIT Delhi', city: 'New Delhi', state: 'Delhi' },
  { name: 'IIT Bombay', city: 'Mumbai', state: 'Maharashtra' },
  { name: 'IIT Madras', city: 'Chennai', state: 'Tamil Nadu' },
  { name: 'Delhi University', city: 'New Delhi', state: 'Delhi' },
  { name: 'BITS Pilani', city: 'Pilani', state: 'Rajasthan' },
  { name: 'NIT Trichy', city: 'Tiruchirappalli', state: 'Tamil Nadu' },
  { name: 'VIT Vellore', city: 'Vellore', state: 'Tamil Nadu' },
  { name: 'Anna University', city: 'Chennai', state: 'Tamil Nadu' },
  { name: 'JNU', city: 'New Delhi', state: 'Delhi' },
  { name: 'SRM University', city: 'Chennai', state: 'Tamil Nadu' },
  { name: 'Lovely Professional University', city: 'Phagwara', state: 'Punjab' },
];

const seedColleges = async () => {
  const count = await College.countDocuments();
  if (count === 0) {
    await College.insertMany(colleges);
    console.log('Colleges seeded');
  }
};

export default seedColleges;
