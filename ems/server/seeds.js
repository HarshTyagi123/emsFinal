const mongoose = require('./config/db');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

const seedData = async () => {
  try {
    
    await User.deleteMany({});

    
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = new User({
      firstname: 'Admin',
      email: 'admin@example.com',
      password: adminPassword,
      role: 'admin',
    });

    
    const empPassword = await bcrypt.hash('employee123', 10);
    const employee = new User({
      firstname: 'John Doe',
      email: 'john@example.com',
      password: empPassword,
      role: 'employee',
    });

    await admin.save();
    await employee.save();

    console.log('✅ Seeded initial data');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
};

seedData();