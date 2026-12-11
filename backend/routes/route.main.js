import express from 'express';
import { Createfunc, Alreadyfunc, verifyToken } from '../controllers/routemains.js';
import { tasksfunc, getTasks, deleteTask, updateTask } from '../controllers/routetasks.js';
const router = express.Router();

router.post('/login', Alreadyfunc);

router.post('/register', Createfunc);

router.post('/protected', verifyToken);

router.post('/tasksfunc', tasksfunc);

router.get('/getTasks', getTasks);

router.delete('/removeTask/:id', deleteTask);

router.put('/update/:id', updateTask)

export default router;  