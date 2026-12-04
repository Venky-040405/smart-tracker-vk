import express from 'express';
import { Createfunc, Alreadyfunc, verifyToken } from '../controllers/routemains.js';
const router = express.Router();

router.post('/login', Alreadyfunc);

router.post('/register', Createfunc);

router.post('/protected', verifyToken);

export default router;  