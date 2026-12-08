import express from 'express';
import routersss from './routes/route.main.js';
import dotenv from 'dotenv';
import connectDB from './lib/db.js';
import cors from 'cors';

// dotenv.config();
const app = express();
const port = 5000;

// connectDB();
app.use(cors());
app.use(express.json());
app.use("/", routersss);
app.listen(port, () => {
    console.log(`http://localhost:${port}`);
})

