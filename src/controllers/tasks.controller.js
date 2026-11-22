const {readFile, writeFile} = require('../utils/file')

const getAllTasks = (req, res) => {
    let tasks = readFile();
    const {status, priority, sort, page, limit} = req.query;

    if (status) {
        tasks = tasks.filter((t) => String(t.status).toLowerCase() === String(status).toLowerCase());
    }

     if (priority) {
        tasks = tasks.filter((t) => String(t.priority).toLowerCase() === String(priority).toLowerCase());
    }

    if (sort === "createdAt") {
        tasks.sort((a, b) => {
        const timeA = new Date(a.createdAt).getTime() || 0;
        const timeB = new Date(b.createdAt).getTime() || 0;
        return timeB - timeA; // En yeni en üstte
        });
    }

     if (page || limit) {
        const p = Math.max(1, Number(page) || 1);
        const l = Number(limit) || 10;
        const start = (p - 1) * l;
        tasks = tasks.slice(start, start + l);
    }

    res.json(tasks);
};

const getTaskById = (req, res) => {
    const tasks = readFile();
    const id = Number(req.params.id);
    const task = tasks.find((n) => n.id === id);

    if (!task) {
        return res.status(404).json({message: 'Görev bulunamadı.'})
    }

    res.json(task);
};

const createTask = (req, res) => {
    const {title, description, priority, assignee} = req.body;
    const tasks = readFile();
    const id = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
    const timeNow = new Date().toISOString();

    const newTask = {
        id: id,
        title: title.trim(),
        description: description ? description.trim() : '',
        status: 'pending',
        priority: priority ? priority.trim() : 'medium',
        assignee: assignee ? assignee.trim().toLowerCase() : null,
        createdAt: timeNow
    }

    tasks.push(newTask);
    writeFile(tasks);
    res.status(201).json({message: 'Yeni görev oluşturuldu.', task: newTask});
};

const updateTask = (req, res) => {
    const id = Number(req.params.id);
    const {title, description, status, priority, assignee} = req.body;
    const tasks = readFile();
    const index = tasks.findIndex((t) => t.id === id);

    if(index === -1){
        return res.status(404).json({message: 'Görev bulunamadı.'})
    }

    const oldTask = tasks[index];
    tasks[index] = {
        ...oldTask, 
        title: title !== undefined ? title.trim() : oldTask.title,
        description: description ?? oldTask.description,
        status: status !== undefined ? status.toLowerCase() : oldTask.status,
        priority: priority !== undefined ? priority.toLowerCase() : oldTask.priority,
        assignee: assignee === undefined ? oldTask.assignee : (assignee ? assignee.trim().toLowerCase() : null),
    };

    writeFile(tasks);
    res.json({message: 'Güncellenen görev:', task: tasks[index]});
};

const deleteTask = (req, res) => {
    const id = Number(req.params.id);
    const tasks = readFile();
    const index = tasks.findIndex((t) => t.id === id);

    if(index === -1){
        return res.status(404).json({message: 'Görev bulunamadı.'})
    }

    const[deleted] = tasks.splice(index, 1);
    writeFile(tasks);
    res.json({message: 'Görev silindi.', task: deleted});
};

const assignTask = (req, res) => {
    const id = Number(req.params.id);
    const {assignee} = req.body;
    const tasks = readFile();
    const index = tasks.findIndex((t) => t.id === id);

    if (index === -1) {
        return res.status(404).json({message: 'Görev bulunamadı.'});
    }

    tasks[index].assignee = assignee ? assignee.trim().toLowerCase() : null;
    writeFile(tasks);
    res.json(tasks[index]);
}

const searchTask = (req, res) => {
    const keyword = (req.query.keyword || '').trim().toLowerCase();

    if (!keyword) {
        return res.status(400).json({message: 'Keyword parametresi zorunlu.'});
    }

    const result = readFile().filter(
        (t) => t.title.toLowerCase().includes(keyword)
    );

    res.json(result);
}

const getByAssignee = (req, res) => {
    const name = req.params.name.trim().toLowerCase();
    const result = readFile().filter((t) => t.assignee === name);
    res.json(result);
}

module.exports = {getAllTasks, getTaskById, createTask, 
    updateTask, deleteTask, assignTask, searchTask, getByAssignee};