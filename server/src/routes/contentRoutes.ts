import { Router } from 'express';
import { getContent } from '../controllers/contentController';

const router = Router();

router.get('/', getContent);

export default router;
