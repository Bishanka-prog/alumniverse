import User from '../models/User.js';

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

export const completeOnboarding = async (req, res) => {
  try {
    const {
      fullName,
      role,
      college,
      course,
      graduationYear,
      bio,
      skills,
      photo,
      linkedinUrl,
      portfolioUrl,
    } = req.body;

    if (!fullName || !role || !college || !course || !graduationYear || !bio) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    if (!['student', 'alumni'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const user = await User.findById(req.user._id);
    user.fullName = fullName;
    user.role = role;
    user.college = college;
    user.course = course;
    user.graduationYear = graduationYear;
    user.bio = bio;
    user.skills = skills || [];
    user.photo = photo || '';
    user.linkedinUrl = linkedinUrl || '';
    user.portfolioUrl = portfolioUrl || '';
    user.onboardingComplete = true;

    await user.save();
    const populated = await User.findById(user._id).populate('college', 'name city state');

    res.json(formatUser(populated));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    const fields = [
      'fullName',
      'course',
      'graduationYear',
      'bio',
      'skills',
      'photo',
      'linkedinUrl',
      'portfolioUrl',
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        user[field] = req.body[field];
      }
    });

    await user.save();
    const populated = await User.findById(user._id).populate('college', 'name city state');

    res.json(formatUser(populated));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCollegeUsers = async (req, res) => {
  try {
    if (!req.user.college) {
      return res.status(400).json({ message: 'Complete onboarding first' });
    }

    const { role, search } = req.query;
    const filter = {
      college: req.user.college._id || req.user.college,
      onboardingComplete: true,
      _id: { $ne: req.user._id },
    };

    if (role && ['student', 'alumni'].includes(role)) {
      filter.role = role;
    }

    if (search) {
      filter.fullName = { $regex: search, $options: 'i' };
    }

    const users = await User.find(filter)
      .select('-password')
      .populate('college', 'name city state')
      .sort({ fullName: 1 });

    res.json(users.map(formatUser));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('college', 'name city state');

    if (!user || !user.onboardingComplete) {
      return res.status(404).json({ message: 'User not found' });
    }

    const userCollege = user.college?._id?.toString() || user.college?.toString();
    const myCollege = req.user.college?._id?.toString() || req.user.college?.toString();

    if (userCollege !== myCollege) {
      return res.status(403).json({ message: 'User not in your college' });
    }

    res.json(formatUser(user));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
