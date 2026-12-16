const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const jwt = require('jsonwebtoken');

// Middleware to verify JWT
const auth = (req, res, next) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access denied' });
  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json({ error: 'Invalid token' });
  }
};

// Create a job (Employers only)
// router.post('/', auth, async (req, res) => {
//   if (req.user.role !== 'employer') return res.status(403).json({ error: 'Only employers can post jobs' });
  
//   try {
//     const job = new Job({ ...req.body, employerId: req.user.id });
//     await job.save();
//     res.status(201).json(job);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to create job' });
//   }
// });
router.post('/', async (req, res) => {
  try {
    const job = new Job({ 
      ...req.body, 
      employerId: req.body.employerId || '000000000000000000000000' 
    });
    await job.save();
    res.status(201).json(job);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Failed to create job' });
  }
});

// Get all jobs (Public)
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

module.exports = router;