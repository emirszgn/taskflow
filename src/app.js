const express = require('express');
const app = express();
const taskRoutes = require('./routes/tasks.routes');
const errorHandler = require('./middleware/errorHandler');
const reportsRouter = require('./routes/reports.routes');
const logger = require('./middleware/logger');

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
    res.send('TASKFLOW API çalışıyor.');
});

app.use('/api/tasks', taskRoutes);
app.use('/api/reports', reportsRouter);

app.use((req, res) => {
    res.status(404).json({ message: 'Adres bulunamadı.' });
});

app.use(errorHandler);

module.exports = app;