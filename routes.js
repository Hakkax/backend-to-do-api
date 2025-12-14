const express = require('express');
const router = express.Router();
const tasks = require('./data');

router.get('/', (req, res) => {
    res.json(tasks);
});

router.post('/', (req, res) => {
    const { titulo, descripcion, completada } = req.body;

    if (!titulo || typeof titulo !== 'string') {
        return res.status(400).json({
            error: 'Campos inválidos. titulo es obligatorio y debe ser texto'
        });
    }

    if (!descripcion || typeof descripcion !== 'string') {
        return res.status(400).json({
            error: 'Campos inválidos. descripcion es obligatorio y debe ser texto'
        });
    }
    
    if (typeof completada !== 'boolean') {
        return res.status(400).json({
            error: 'Campos inválidos. completada es obligatorio y debe ser booleano'
        });
    }

    const newTask = {
        id: tasks.length + 1,
        titulo,
        descripcion: descripcion || '',
        completada
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    const { titulo, descripcion, completada } = req.body;

    if (completada !== undefined && typeof completada !== 'boolean') {
        return res.status(400).json({ error: 'completada debe ser boolean' });
    }
    
    if (titulo !== undefined && typeof titulo !== 'string') {
        return res.status(400).json({ error: 'titulo debe ser string' });
    }
    
    if (descripcion !== undefined && typeof descripcion !== 'string') {
        return res.status(400).json({ error: 'descripcion debe ser string' });
    }

    if (titulo !== undefined) task.titulo = titulo;
    if (descripcion !== undefined) task.descripcion = descripcion;
    if (completada !== undefined) task.completada = completada;

    res.json(task);
});

router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    const deleted = tasks.splice(index, 1);
    res.json(deleted[0]);
});

module.exports = router;