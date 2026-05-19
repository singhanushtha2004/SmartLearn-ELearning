import express from 'express'
import dotenv from 'dotenv'
import { connectDb } from './database/db.js';
import dummySubscription from "./middlewares/dummySubscription.js";
import cors from'cors';

dotenv.config({ path: './server/.env' });

const app = express()

//using middlewares
app.use(express.json());
app.use(cors());

const port = process.env.PORT||5000;

app.get('/', (req, res) => {
  res.send('Server is working!');
});

app.use("/uploads",express.static("uploads"));

//importing routes 
import userRoutes from './routes/user.js';
import courseRoutes from './routes/course.js';
import adminRoutes from './routes/admin.js';
import externalRoutes from './routes/external.js';

app.use(dummySubscription); //forced subscription for all users(just for testing)

//using routes
app.use('/api',userRoutes);
app.use('/api',courseRoutes);
app.use('/api',adminRoutes);
app.use('/api',externalRoutes);

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
    connectDb()
});