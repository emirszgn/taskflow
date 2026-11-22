const express = require('express');
const router = express.Router();

const { validateCreate, validateUpdate, validateAssign, validateId} = require('../middleware/validation');

const {getAllTasks, getTaskById, createTask,
    updateTask, deleteTask, assignTask, searchTask, getByAssignee} = require('../controllers/tasks.controller');

router.get('/', getAllTasks);
router.get('/search', searchTask);              // /:id'den önce
router.get('/assignee/:name', getByAssignee);   // /:id'den önce
router.get('/:id', validateId, getTaskById);

router.post('/', validateCreate, createTask);

router.put('/:id', validateId, validateUpdate, updateTask);

router.patch('/:id/assign', validateId, validateAssign, assignTask);

router.delete('/:id', validateId, deleteTask);

module.exports = router;