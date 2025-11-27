const router = require('express').Router();
const Vote = require('../models/Vote');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// JWT middleware
const verify = (req,res,next)=>{
  const token = req.headers.authorization;
  if(!token) return res.status(401).json({ message:'Unauthorized' });
  try{
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  }catch(err){ res.status(401).json({ message:'Invalid token' }); }
};

// Cast vote
router.post('/cast', verify, async (req,res)=>{
  try{
    const user = await User.findById(req.user.id);
    if(user.hasVoted) return res.status(400).json({ message:'Already voted' });
    await Vote.create({ candidate:req.body.candidate, user:user._id });
    user.hasVoted = true;
    await user.save();
    res.json({ message:'Vote cast successfully' });
  }catch(err){ res.status(500).json({ message:err.message }); }
});

// Results
router.get('/results', async (req,res)=>{
  try{
    const results = await Vote.aggregate([
      { $group: { _id:"$candidate", count:{ $sum:1 } } }
    ]);
    res.json(results);
  }catch(err){ res.status(500).json({ message:err.message }); }
});

module.exports = router;
