import express from 'express';
import dotenv from 'dotenv';
import connectDb from './config/db.js';
import studentRoutes from './routes/student.routes.js';
import cors from 'cors';

dotenv.config();
const app = express();
connectDb();

app.use(cors());
app.use(express.json());
app.use('/api/students', studentRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});