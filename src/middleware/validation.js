const { STATUSES, PRIORITIES } = require('../utils/constants');

const validateCreate = (req, res, next) => {
    const { title, description, priority, assignee } = req.body || {};

    if (typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({ message: 'title zorunlu ve yazı olmalı.' });
    }

    if (description !== undefined && typeof description !== 'string') {
        return res.status(400).json({ message: 'description yazı olmalı.' });
    }

    if (priority !== undefined && !PRIORITIES.includes(priority)) {
        return res.status(400).json({ message: 'priority low, medium veya high olmalı.' });
    }

    if (assignee !== undefined && assignee !== null &&
        (typeof assignee !== 'string' || assignee.trim() === '')) {
        return res.status(400).json({ message: 'assignee boş olmayan bir yazı ya da null olmalı.' });
    }

    next();
};

const validateUpdate = (req, res, next) => {
    const { title, description, status, priority, assignee } = req.body || {};

    if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
        return res.status(400).json({ message: 'title boş olmayan bir yazı olmalı.' });
    }

    if (description !== undefined && typeof description !== 'string') {
        return res.status(400).json({ message: 'description yazı olmalı.' });
    }

    if (status !== undefined && !STATUSES.includes(status)) {
        return res.status(400).json({ message: 'status pending, in-progress veya completed olmalı.' });
    }

    if (priority !== undefined && !PRIORITIES.includes(priority)) {
        return res.status(400).json({ message: 'priority low, medium veya high olmalı.' });
    }

    if (assignee !== undefined && assignee !== null &&
        (typeof assignee !== 'string' || assignee.trim() === '')) {
        return res.status(400).json({ message: 'assignee boş olmayan bir yazı ya da null olmalı.' });
    }

    next();
};

const validateAssign = (req, res, next) => {
    const { assignee } = req.body || {};

    if (assignee === undefined) {
        return res.status(400).json({ message: 'assignee alanı zorunlu.' });
    }

    if (assignee !== null && (typeof assignee !== 'string' || assignee.trim() === '')) {
        return res.status(400).json({ message: 'assignee boş olmayan bir yazı ya da null olmalı.' });
    }

    next();
};

const validateId = (req, res, next) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1 ) {
        return res.status(400).json({message: 'id sıfırdan büyük olmalı.'});
    }

    next();
}

module.exports = { validateCreate, validateUpdate, validateAssign, validateId };