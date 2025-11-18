// src/routes/task.routes.js
const { Router } = require('express');
const {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/task.controller');

const router = Router();

// Obtener todas las tareas
router.get('/', getAllTasks);

// Crear una nueva tarea
router.post('/', createTask);

// Actualizar una tarea
router.put('/:id', updateTask);

// Eliminar una tarea
router.delete('/:id', deleteTask);

module.exports = router;