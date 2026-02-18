import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors'
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';

import authRoutes from './routes/auth.route.js'
import userRoutes from './routes/user.route.js'
import ticketRoutes from './routes/ticket.route.js'


const app = express();


const PORT = process.env.PORT || 8000;


const corsOptions = {
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin) return callback(null, true);

        const allowedOrigins = ['http://localhost:3000'];
        if (process.env.FRONTEND_URL) {
            allowedOrigins.push(process.env.FRONTEND_URL);
            // Also allow the frontend URL without protocol if it was set that way, specific for some edge cases
            allowedOrigins.push(process.env.FRONTEND_URL.replace(/\/$/, ""));
        }

        if (allowedOrigins.indexOf(origin) !== -1 || origin.endsWith('.vercel.app')) {
            callback(null, true);
        } else {
            console.log("Blocked by CORS:", origin);
            callback(new Error('Not allowed by CORS'));
        }
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
};


app.use(cors(corsOptions));
app.use(express.json())
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: true }));


app.options("*", cors()); // Allow all OPTIONS preflight requests


app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/user', userRoutes)
app.use('/api/v1/ticket', ticketRoutes)



app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

app.listen(PORT, () => {

    console.log(`Server is running on port ${PORT}`);

})