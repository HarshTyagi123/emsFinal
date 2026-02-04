const express = require('express');
const router = express.Router();
const { createTask, getAllUsers, getMe, updateTaskStatus } = require('../controllers/taskController');
const authMiddleware = require('../middleware/authMiddleware'); 


router.use(authMiddleware); 

router.post('/tasks', createTask);         
router.get('/users', getAllUsers);         
router.get('/me', getMe);                  
router.put('/tasks/:taskId', updateTaskStatus); 

module.exports = router;