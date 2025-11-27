const router = require('express').Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register
router.post('/register', async (req,res)=>{
  try{
    const { username, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    await User.create({ username, password: hashed });
    res.status(201).json({ message:'User registered' });
  }catch(err){
    res.status(400).json({ message: err.message });
  }
});

// Login
router.post('/login', async (req,res)=>{
  try{
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if(!user) return res.status(400).json({ message:'Invalid credentials' });
    const valid = await bcrypt.compare(password, user.password);
    if(!valid) return res.status(400).json({ message:'Invalid credentials' });
    const token = jwt.sign({ id:user._id, isAdmin:user.isAdmin }, process.env.JWT_SECRET);
    res.json({ token });
  }catch(err){
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
