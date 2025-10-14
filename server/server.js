import express, { json } from 'express';
import cors from 'cors';
import "dotenv/config";
import { clerkMiddleware,requireAuth } from '@clerk/express'
import aiRoute from './routes/aiRoute.js';





const app = express();

app.use(cors());
app.use(express.json())
app.use(clerkMiddleware())


app.get('/',(req,res)=>res.send("Server is Live"))
app.use(requireAuth())

app.use('/api/ai',aiRoute)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});