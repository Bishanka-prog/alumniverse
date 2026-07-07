import express from 'express';
import {
  completeOnboarding,
  updateProfile,
  getCollegeUsers,
  getUserById,
} from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.put('/onboarding', protect, completeOnboarding);
router.put('/profile', protect, updateProfile);
router.get('/college', protect, getCollegeUsers);
router.get('/:id', protect, getUserById);

export default router;
