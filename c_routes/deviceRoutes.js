import express from 'express';
import {
    getDevice,
    createDevice,
    updateDevice,
} from '../b_controllers/deviceController.js';

const router = express.Router();

router.get('/device/:id', getDevice);
router.post('/device/', createDevice);
router.put('/device/:id', updateDevice);

export default router;