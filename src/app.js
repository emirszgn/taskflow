const express = require('express');
const app = express();
const taskRoutes = require('./routes/tasks.routes');
const reportsRouter = require('./routes/reports.routes');
const logger = require('./middleware/logger');

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
    res.send('TASKFLOW API çalışıyor.');
});

app.use('/api/tasks', taskRoutes);
app.use('/api/reports', reportsRouter);

module.exports = app;