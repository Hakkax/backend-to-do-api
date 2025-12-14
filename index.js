const express = require('express');
const app = express();
const taskRoutes = require('./routes');

const PORT = 3000;

app.use(express.json());

app.use('/tasks', taskRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'OK' });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});