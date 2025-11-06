const mongoose = require('mongoose');
const User = require('./src/models/User');
require('dotenv').config();

const checkAdminUser = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find admin user
    const adminUser = await User.findOne({ role: 'admin' });
    
    if (adminUser) {
      console.log('Admin user found:');
      console.log('Email:', adminUser.email);
      console.log('Role:', adminUser.role);
      console.log('Is Active:', adminUser.isActive);
      console.log('Created At:', adminUser.createdAt);
      console.log('Password Hash Length:', adminUser.password ? adminUser.password.length : 'No password');
    } else {
      console.log('No admin user found');
    }

    // List all users
    const allUsers = await User.find({}, { email: 1, role: 1, isActive: 1 });
    console.log('\nAll users:');
    allUsers.forEach(user => {
      console.log(`- ${user.email} (${user.role}) - Active: ${user.isActive}`);
    });

  } catch (error) {
    console.error('Error checking admin user:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the script
checkAdminUser();
