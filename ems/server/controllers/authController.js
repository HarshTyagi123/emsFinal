const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');


const login = async (req, res) => {
  console.log('--- LOGIN REQUEST ---');
  console.log('Request Body:', req.body);

  const { email, password } = req.body;

  try {
    console.log('Looking for user with email:', email);
    const user = await User.findOne({ email });
    console.log('User found:', !!user);

    if (!user) {
      console.log('Login failed: No user found with email:', email);
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    console.log('Comparing provided password...');
    const isMatch = await user.comparePassword(password);
    console.log('Password match result:', isMatch);

    if (!isMatch) {
      console.log('Login failed: Password mismatch for user:', email);
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    
    console.log('JWT Secret Check:', !!process.env.JWT_SECRET); 
    console.log('JWT Secret (first 10 chars):', (process.env.JWT_SECRET || '').substring(0, 10));

    const token = jwt.sign(
      { id: user._id, role: user.role, firstname: user.firstname },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    console.log('JWT Token generated successfully.');

    res.json({
      token,
      user: {
        id: user._id,
        firstname: user.firstname,
        email: user.email,
        role: user.role,
        taskCounts: user.taskCounts,
      },
    });

  } catch (err) {
    console.error('--- LOGIN ERROR ---');
    console.error('Error Message:', err.message);
    console.error('Error Name:', err.name);
    console.error('Error Stack:', err.stack);
    console.error('Full Error Object:', err); 
    res.status(500).send('Server Error');
  }
  console.log('--- END LOGIN REQUEST ---');
};


const register = async (req, res) => {
  const { firstname, email, password, role } = req.body;

  try {
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    
    const newUser = new User({
      firstname,
      email,
      password, 
      role: 'employee'
    });

    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    newUser.password = hashedPassword; 
    

   
    await newUser.save();
    console.log('User saved successfully. New user ID:', newUser._id);

    
    const token = jwt.sign(
      { id: newUser._id, role: newUser.role, firstname: newUser.firstname },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    console.log('JWT Token generated successfully for new user.');

    res.status(201).json({
      token,
      user: {
        id: newUser._id,
        firstname: newUser.firstname,
        email: newUser.email,
        role: newUser.role,
        taskCounts: newUser.taskCounts,
      },
    });

  } catch (err) {
   
    console.error('Error Message:', err.message);
    console.error('Error Name:', err.name);
    console.error('Error Code:', err.code);
    console.error('Error Stack:', err.stack);
    console.error('Full Error Object:', err);

    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(val => val.message);
      return res.status(400).json({ message: messages.join(', ') });
    }

    if (err.code === 11000) {
        console.log('Duplicate key error occurred:', err.keyValue);
        return res.status(400).json({ message: `User already exists with this ${Object.keys(err.keyValue)[0]}` });
    }

    res.status(500).send('Server Error');
  }
};

module.exports = { login, register };