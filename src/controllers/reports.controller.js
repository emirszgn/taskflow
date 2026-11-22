const {readFile} = require('../utils/file');
const { STATUSES, PRIORITIES } = require('../utils/constants');

const completed = (req, res) => {
    const completedTasks = readFile().filter((t) => t.status === 'completed');
    const count = completedTasks.length;
    res.json({completed: count, tasks:completedTasks});
};

const pending = (req, res) => {
    const pendingTasks = readFile().filter((t) => t.status === 'pending');
    const count = pendingTasks.length;
    res.json({completed: count, tasks:pendingTasks});
};

const summary = (req, res) => {
    const tasks = readFile();

    const byStatus = {};
    STATUSES.forEach((s) => {
        byStatus[s] = tasks.filter((t) => t.status === s).length;
    });

    const byPriority = {};
    PRIORITIES.forEach((p) => {
        byPriority[p] = tasks.filter((t) => t.priority === p).length;
    });

    res.json({
        total: tasks.length,
        unassigned: tasks.filter((t) => t.assignee === null).length,
        byStatus,
        byPriority
    });
};

module.exports = {completed, pending, summary};