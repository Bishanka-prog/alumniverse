import Opportunity from '../models/Opportunity.js';

export const getOpportunities = async (req, res) => {
  try {
    if (!req.user.college) {
      return res.status(400).json({ message: 'Complete onboarding first' });
    }

    const collegeId = req.user.college._id || req.user.college;
    const { type } = req.query;

    const filter = { college: collegeId };
    if (type) filter.type = type;

    const opportunities = await Opportunity.find(filter)
      .populate('postedBy', 'fullName photo role course')
      .populate('college', 'name')
      .sort({ createdAt: -1 });

    res.json(opportunities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyOpportunities = async (req, res) => {
  try {
    const opportunities = await Opportunity.find({ postedBy: req.user._id })
      .populate('college', 'name')
      .sort({ createdAt: -1 });

    res.json(opportunities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getOpportunityById = async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id)
      .populate('postedBy', 'fullName photo role course linkedinUrl')
      .populate('college', 'name');

    if (!opportunity) {
      return res.status(404).json({ message: 'Opportunity not found' });
    }

    const collegeId = req.user.college?._id?.toString() || req.user.college?.toString();
    if (opportunity.college._id.toString() !== collegeId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(opportunity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createOpportunity = async (req, res) => {
  try {
    const {
      title,
      type,
      company,
      description,
      location,
      mode,
      applicationLink,
      contactEmail,
      deadline,
      stipend,
    } = req.body;

    if (!title || !type || !company || !description || !location || !mode) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    const opportunity = await Opportunity.create({
      title,
      type,
      company,
      description,
      location,
      mode,
      applicationLink,
      contactEmail,
      deadline,
      stipend,
      postedBy: req.user._id,
      college: req.user.college._id || req.user.college,
    });

    const populated = await Opportunity.findById(opportunity._id)
      .populate('postedBy', 'fullName photo role')
      .populate('college', 'name');

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateOpportunity = async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id);

    if (!opportunity) {
      return res.status(404).json({ message: 'Opportunity not found' });
    }

    if (opportunity.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const fields = [
      'title',
      'type',
      'company',
      'description',
      'location',
      'mode',
      'applicationLink',
      'contactEmail',
      'deadline',
      'stipend',
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        opportunity[field] = req.body[field];
      }
    });

    await opportunity.save();
    const populated = await Opportunity.findById(opportunity._id)
      .populate('postedBy', 'fullName photo role')
      .populate('college', 'name');

    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteOpportunity = async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id);

    if (!opportunity) {
      return res.status(404).json({ message: 'Opportunity not found' });
    }

    if (opportunity.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await opportunity.deleteOne();
    res.json({ message: 'Opportunity deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
