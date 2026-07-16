import { Router } from 'express';
import { confirmImport, exportCsv, exportJson } from '../controllers/import.controller';

const router = Router();

router.post('/confirm', confirmImport);
router.get('/export/csv', exportCsv);
router.get('/export/json', exportJson);

export default router;
