import { Router } from 'express';
import { historyService } from '../services/history.service';

const router = Router();

router.get('/history', (req, res) => {
  res.status(200).json(historyService.getHistory());
});

router.delete('/history', (req, res) => {
  historyService.clearHistory();
  res.status(200).json({ success: true, message: 'History cleared successfully' });
});

export default router;
