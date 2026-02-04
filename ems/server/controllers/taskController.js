
const User = require('../models/User');


const createTask = async (req, res) => {
  console.log('--- CREATE TASK REQUEST ---');
  console.log('Request Body:', req.body);
  console.log('User ID from JWT (req.user.id):', req.user?.id);
  console.log('User Role from JWT (req.user.role):', req.user?.role);

  const { title, description, date, asignTo, category } = req.body;
  
  try {
    console.log('Looking for employee with firstname:', asignTo.trim());
    
    const employee = await User.findOne({ firstname: asignTo.trim() });
    console.log('Employee found:', !!employee); 
    if (!employee) {
      console.log('Create Task Error: Employee not found with name:', asignTo.trim());
      return res.status(404).json({ message: 'Employee not found' });
    }
    console.log('Found Employee Object (before modification):', employee.toObject({ virtuals: false, getters: false }));

    
    const newTask = {
      title,
      description,
      date: new Date(date),
      category,
      asignTo: asignTo.trim(), 
      active: false,
      newTask: true,
      completed: false,
      failed: false,
    };
    console.log('New Task Object created:', newTask);

    
    employee.tasks.push(newTask);
    console.log('Task pushed to employee.tasks array. New length:', employee.tasks.length);

  
    employee.taskCounts.newTask += 1;
    console.log('Updated employee.taskCounts.newTask:', employee.taskCounts.newTask);

    console.log('Attempting to save employee document to database...');
   
    await employee.save();
    console.log('Employee saved successfully. Updated ID:', employee._id);

    res.status(201).json({
      message: 'Task created successfully',
      task: newTask,
      updatedEmployee: {
        id: employee._id,
        firstname: employee.firstname,
        taskCounts: employee.taskCounts,
      },
    });

  } catch (err) {
    console.error('--- CREATE TASK ERROR ---');
    console.error('Error Message:', err.message);
    console.error('Error Name:', err.name);
    console.error('Error Code:', err.code); 
    console.error('Error Stack:', err.stack);
    console.error('Full Error Object:', err); 

    
    if (err.name === 'ValidationError') {
      console.log('Validation Error occurred:', err.errors);
      const messages = Object.values(err.errors).map(val => val.message);
      return res.status(400).json({ message: messages.join(', ') });
    }

    
    if (err.code === 11000) {
        console.log('Duplicate key error occurred:', err.keyValue);
        return res.status(400).json({ message: `User already exists with this ${Object.keys(err.keyValue)[0]}` });
    }

    
    res.status(500).send('Server Error');
  }
  console.log('--- END CREATE TASK REQUEST ---');
};


const getAllUsers = async (req, res) => {
  try {
    console.log('Fetching all EMPLOYEE users from database...');
    const users = await User.find({ role: 'employee' }, '-password'); 
    console.log('Fetched EMPLOYEE users count:', users.length);
    res.json(users);
  } catch (err) {
    console.error('--- GET ALL USERS ERROR ---');
    console.error('Error Message:', err.message);
    console.error('Error Name:', err.name);
    console.error('Error Stack:', err.stack);
    console.error('Full Error Object:', err);
    res.status(500).send('Server Error');
  }
  console.log('--- END GET ALL USERS REQUEST ---');
};


const getMe = async (req, res) => {
  console.log('--- GET ME REQUEST ---');
  console.log('User ID from JWT (req.user.id):', req.user?.id);
  console.log('User Role from JWT (req.user.role):', req.user?.role);

  try {
    console.log('Fetching user profile for ID:', req.user.id);
    const user = await User.findById(req.user.id, '-password'); 
    console.log('User found:', !!user); 
    if (!user) {
      console.log('Get Me Error: User not found with ID:', req.user.id);
      return res.status(404).json({ message: 'User not found' });
    }
    console.log('Fetched User Object:', user.toObject({ virtuals: false, getters: false }));
    res.json(user);
  } catch (err) {
    console.error('--- GET ME ERROR ---');
    console.error('Error Message:', err.message);
    console.error('Error Name:', err.name);
    console.error('Error Stack:', err.stack);
    console.error('Full Error Object:', err); 
    res.status(500).send('Server Error');
  }
  console.log('--- END GET ME REQUEST ---');
};


const updateTaskStatus = async (req, res) => {
  console.log('--- UPDATE TASK STATUS REQUEST ---');
  console.log('Request Params:', req.params);
  console.log('Request Body:', req.body);
  console.log('User ID from JWT (req.user.id):', req.user?.id);
  console.log('User Role from JWT (req.user.role):', req.user?.role);

  const { taskId } = req.params;
  const { status } = req.body; 

  try {
    console.log('Fetching user document for ID:', req.user.id);
    
    const user = await User.findById(req.user.id);
    console.log('User found for update:', !!user);
    if (!user) {
      console.log('Update Task Status Error: User not found with ID:', req.user.id);
      return res.status(404).json({ message: 'User not found' });
    }
    console.log('Found User Object (before task update):', user.toObject({ virtuals: false, getters: false }));

    console.log('Finding task with ID:', taskId);
    
    const taskIndex = user.tasks.findIndex(task => task._id.toString() === taskId);
    console.log('Task index found:', taskIndex);
    if (taskIndex === -1) {
      console.log('Update Task Status Error: Task not found with ID:', taskId, 'for user:', req.user.id);
      return res.status(404).json({ message: 'Task not found' });
    }

    const task = user.tasks[taskIndex];
    console.log('Found Task Object (before status change):', task);

   
    task.active = false;
    task.newTask = false;
    task.completed = false;
    task.failed = false;

    console.log('Setting new status for task:', status);
    
    switch (status) {
      case 'accept':
        task.active = true;
        task.newTask = false;
        
        user.taskCounts.active += 1;
        user.taskCounts.newTask -= 1;
        console.log('Task marked as active. Updated counts - Active:', user.taskCounts.active, 'New:', user.taskCounts.newTask);
        break;
      case 'complete':
        task.completed = true;
        task.active = false;
        
        user.taskCounts.completed += 1;
        user.taskCounts.active -= 1;
        console.log('Task marked as completed. Updated counts - Completed:', user.taskCounts.completed, 'Active:', user.taskCounts.active);
        break;
      case 'fail':
        task.failed = true;
        task.active = false;
       
        user.taskCounts.failed += 1;
        user.taskCounts.active -= 1;
        console.log('Task marked as failed. Updated counts - Failed:', user.taskCounts.failed, 'Active:', user.taskCounts.active);
        break;
      default:
        console.log('Update Task Status Error: Invalid status provided:', status);
        return res.status(400).json({ message: 'Invalid status' });
    }
    console.log('Updated Task Object (after status change):', task);
    console.log('Updated User Object (before save):', user.toObject({ virtuals: false, getters: false }));

    console.log('Attempting to save user document after task status update...');
    
    await user.save();
    console.log('User saved successfully after task status update. Updated ID:', user._id);

    res.json({
      message: `Task marked as ${status}`,
      updatedTask: task,
      updatedUser: {
        id: user._id,
        firstname: user.firstname,
        taskCounts: user.taskCounts,
      },
    });

  } catch (err) {
    console.error('--- UPDATE TASK STATUS ERROR ---');
    console.error('Error Message:', err.message);
    console.error('Error Name:', err.name);
    console.error('Error Code:', err.code); 
    console.error('Error Stack:', err.stack);
    console.error('Full Error Object:', err); 

    
    if (err.name === 'ValidationError') {
      console.log('Validation Error occurred:', err.errors);
      const messages = Object.values(err.errors).map(val => val.message);
      return res.status(400).json({ message: messages.join(', ') });
    }

    
    if (err.code === 11000) {
        console.log('Duplicate key error occurred:', err.keyValue);
        return res.status(400).json({ message: `Duplicate key error: ${Object.keys(err.keyValue)[0]}` });
    }

   
    res.status(500).send('Server Error');
  }
  console.log('--- END UPDATE TASK STATUS REQUEST ---');
};

module.exports = { createTask, getAllUsers, getMe, updateTaskStatus };