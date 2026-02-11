import { Router } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { telegramLogin } from '../modules/auth/auth.controller.js';
import { authRequired, requireRole } from '../middleware/auth.js';
import { getAgents, patchAgentRole } from '../modules/agents/agents.controller.js';
import { getShop, getShops, patchAssignShop, postShop, putShop } from '../modules/shops/shops.controller.js';
import { getReturns, postReturn } from '../modules/returns/returns.controller.js';
import { getAnalyticsOverview } from '../modules/analytics/analytics.controller.js';

export const router = Router();

router.get('/health', (req, res) => res.json({ status: 'ok' }));
router.post('/auth/telegram', asyncHandler(telegramLogin));

router.use(authRequired);

router.get('/agents', requireRole('admin'), asyncHandler(getAgents));
router.patch('/agents/:id/role', requireRole('admin'), asyncHandler(patchAgentRole));

router.post('/shops', requireRole('admin'), asyncHandler(postShop));
router.get('/shops', asyncHandler(getShops));
router.get('/shops/:id', asyncHandler(getShop));
router.put('/shops/:id', requireRole('admin'), asyncHandler(putShop));
router.patch('/shops/:id/assign', requireRole('admin'), asyncHandler(patchAssignShop));

router.post('/returns', asyncHandler(postReturn));
router.get('/returns', asyncHandler(getReturns));

router.get('/analytics/overview', requireRole('admin'), asyncHandler(getAnalyticsOverview));
