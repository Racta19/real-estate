import express from 'express';
import { getManager } from '../controllers/managerController.js';


const router = express.Router();

router.get('/:cognitoId', getManager);
router.post('/', getManager);

export default router;