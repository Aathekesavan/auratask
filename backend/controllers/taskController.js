const Task = require('../models/Task');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Get all tasks
// @route   GET /api/tasks
// @access  Private
const getTasks = asyncHandler(async (req, res, next) => {
  let tasks;

  // Admins can see all tasks, regular users only see their own tasks
  if (req.user.role === 'admin') {
    tasks = await Task.find().populate('createdBy', 'name email role');
  } else {
    tasks = await Task.find({ createdBy: req.user.id });
  }

  res.status(200).json({
    success: true,
    count: tasks.length,
    tasks,
  });
});

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
const getTask = asyncHandler(async (req, res, next) => {
  const task = await Task.findById(req.params.id).populate('createdBy', 'name email role');

  if (!task) {
    return next(new ErrorResponse(`Task not found with id of ${req.params.id}`, 404));
  }

  // Ensure user owns the task or is an admin
  if (task.createdBy.id !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to view tasks created by other users`, 403)
    );
  }

  res.status(200).json({
    success: true,
    task,
  });
});

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
const createTask = asyncHandler(async (req, res, next) => {
  // Add user to req.body.createdBy
  req.body.createdBy = req.user.id;

  const task = await Task.create(req.body);

  res.status(201).json({
    success: true,
    task,
  });
});

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = asyncHandler(async (req, res, next) => {
  let task = await Task.findById(req.params.id);

  if (!task) {
    return next(new ErrorResponse(`Task not found with id of ${req.params.id}`, 404));
  }

  // Users can only update their own tasks (Admins are also blocked from editing other users' details, only viewing/deleting)
  if (task.createdBy.toString() !== req.user.id) {
    return next(
      new ErrorResponse(`Not authorized to update this task`, 403)
    );
  }

  // Update task
  task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    task,
  });
});

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = asyncHandler(async (req, res, next) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return next(new ErrorResponse(`Task not found with id of ${req.params.id}`, 404));
  }

  // Standard users can only delete their own tasks. Admins can delete any task.
  if (task.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to delete this task`, 403)
    );
  }

  await task.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Task successfully removed',
  });
});

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
};
