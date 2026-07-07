import express from 'express';
import {
  getOpportunities,
  getMyOpportunities,
  getOpportunityById,
  createOpportunity,
  updateOpportunity,
  deleteOpportunity,
} from '../controllers/opportunityController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getOpportunities);
router.get('/my', protect, getMyOpportunities);
router.get('/:id', protect, getOpportunityById);
router.post('/', protect, createOpportunity);
router.put('/:id', protect, updateOpportunity);
router.delete('/:id', protect, deleteOpportunity);

export default router;
