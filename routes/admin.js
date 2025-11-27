const router = require('express').Router();
const User = require('../models/User');
const Vote = require('../models/Vote');
const jwt = require('jsonwebtoken');

const verifyAdmin = (req,res,next)=>{
  const token = req.headers.authorization;
  if(!token) return res.status(401).json({ message:'Unauthorized' });
  try{
    const user = jwt.verify(token, process.env.JWT_SECRET);
    if(!user.isAdmin) return res.status(403).json({ message:'Forbidden' });
    next();
  }catch(err){ res.status(401).json({ message:'Invalid token' }); }
};

// All users
router.get('/voters', verifyAdmin, async (req,res)=>{
  const users = await User.find().select('-password');
  res.json(users);
});

// Admin results
router.get('/results', verifyAdmin, async (req,res)=>{
  const results = await Vote.aggregate([
    { $group: { _id:"$candidate", count:{ $sum:1 } } }
  ]);
  res.json(results);
});

module.exports = router;
