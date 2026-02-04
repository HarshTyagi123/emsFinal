const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  firstname: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*\.\w{2,}$/i, 'Please enter a valid email'],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
  },
  role: {
    type: String,
    enum: ['admin', 'employee'],
    default: 'employee',
  },
  taskCounts: {
    newTask: { type: Number, default: 0 },
    active: { type: Number, default: 0 },
    completed: { type: Number, default: 0 },
    failed: { type: Number, default: 0 },
  },
  tasks: [
    {
      title: { type: String, required: true },
      description: { type: String, required: true },
      date: { type: Date, required: true },
      category: { type: String, required: true },
      asignTo: { type: String, required: true },
      active: { type: Boolean, default: false },
      newTask: { type: Boolean, default: true },
      completed: { type: Boolean, default: false },
      failed: { type: Boolean, default: false },
      createdAt: { type: Date, default: Date.now },
    },
  ],
}, {
  timestamps: true,
});


userSchema.methods.comparePassword = async function(candidatePassword) {
 
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);