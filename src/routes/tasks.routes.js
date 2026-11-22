const express = require('express');
const router = express.Router();

const {getAllTasks, getTaskById, createTask,
    updateTask, deleteTask, assignTask, searchTask, getByAssignee} = require('../controllers/tasks.controller');

router.get('/', getAllTasks);
router.get('/search', searchTask);              // /:id'den önce
router.get('/assignee/:name', getByAssignee);   // /:id'den önce
router.get('/:id', getTaskById);

router.post('/', createTask);

router.put('/:id', updateTask);

router.patch('/:id/assign', assignTask);

router.delete('/:id', deleteTask);

module.exports = router;