import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

const formatUser = (user) => ({
  _id: user._id,
  email: user.email,
  fullName: user.fullName,
  role: user.role,
  college: user.college,
  course: user.course,
  graduationYear: user.graduationYear,
  bio: user.bio,
  skills: user.skills,
  photo: user.photo,
  linkedinUrl: user.linkedinUrl,
  portfolioUrl: user.portfolioUrl,
  onboardingComplete: user.onboardingComplete,
  createdAt: user.createdAt,
});

export const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const user = await User.create({ email, password });
    const populated = await User.findById(user._id).populate('college', 'name city state');

    res.status(201).json({
      token: generateToken(user._id),
      user: formatUser(populated),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email }).populate('college', 'name city state');
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({
      token: generateToken(user._id),
      user: formatUser(user),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMe = async (req, res) => {
  res.json(formatUser(req.user));
};
