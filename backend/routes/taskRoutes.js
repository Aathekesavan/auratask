const express = require('express');
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { createTaskValidator, updateTaskValidator } = require('../validators/taskValidator');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Apply protect middleware to all routes below
router.use(protect);

router
  .route('/')
  .get(getTasks)
  .post(createTaskValidator, createTask);

router
  .route('/:id')
  .get(getTask)
  .put(updateTaskValidator, updateTask)
  .delete(deleteTask);

module.exports = router;
