const express = require('express');
const router = express.Router();
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  getTaskStats
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const { taskValidation, validate } = require('../middleware/validation');

router.get('/stats', protect, getTaskStats);
router.get('/', protect, getTasks);
router.get('/:id', protect, getTask);
router.post('/', protect, taskValidation, validate, createTask);
router.put('/:id', protect, taskValidation, validate, updateTask);
router.delete('/:id', protect, deleteTask);

module.exports = router;