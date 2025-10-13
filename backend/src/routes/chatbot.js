import { Router } from 'express';
import { chatbotRespond } from '../controllers/chatbotController.js';

const router = Router();

router.post('/', chatbotRespond);

export default router;


