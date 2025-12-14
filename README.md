# API To-Do con Express.js

## Descripción
API de tareas para to-do list

## Instalación
npm install
npm start

Servidor: http://localhost:3000

## Endpoints

### GET /tasks
Lista las tareas.

### POST /tasks
{
  "titulo": "levantarse",
  "descripcion": "salir de la cama y ponerse zapatos",
  "completada": false
}

### PUT /tasks/:id
{
  "titulo": "cepillarse",
  "descripcion": "tomar el cepillo y lavarse los dientes",
  "completada": true
}

### DELETE /tasks/:id
Elimina una tarea por ID.