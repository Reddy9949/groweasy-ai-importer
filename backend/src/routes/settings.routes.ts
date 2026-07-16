import { Router } from 'express';
import { getSettings, updateSettings, testConnection } from '../controllers/settings.controller';

const router = Router();

router.get('/settings', getSettings);
router.post('/settings', updateSettings);
router.post('/settings/test-connection', testConnection);
router.post('/settings/test', testConnection);

export default router;
