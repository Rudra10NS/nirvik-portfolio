import { Router } from 'express';
import { getMode, setMode } from '../controllers/modeController.js';

const router = Router();

router.get('/', getMode);
router.post('/', setMode);

export default router;


