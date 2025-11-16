import express from 'express';
import dotenv from 'dotenv';
import bodyparser from "body-parser";
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { authMiddleWare } from './middleware/AuthMiddleware.js';
/* Route imports to be added later */
import tenantRoutes from './routes/tenantRoutes.js'
import managerRoutes from './routes/managerRoutes.js'

/* Configurations */
dotenv.config();
const app = express();
app.use(express.json());
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({policy: 'cross-origin'}));
app.use(morgan('common'));
app.use(bodyparser.json());
app.use(bodyparser.urlencoded({extended: false}));
app.use(cors());

/* Routes */
app.get('/', (req, res) => {
    res.send("home");
});

app.use('/tenants', authMiddleWare(["tenant"]), tenantRoutes)
app.use('/managers', authMiddleWare(["manager"]), managerRoutes);

/* Server */
const port = process.env.PORT || 3002;
app.listen(port, () => {
    console.log(`Server running on port: ${port}`);
});