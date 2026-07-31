import { Router } from 'express';
const router = Router();

router.get('/health', (_req, res) => res.json({ ok: true, scope: 'admin' }));

export default router;
