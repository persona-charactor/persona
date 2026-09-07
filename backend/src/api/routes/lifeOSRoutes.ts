import type { Router } from '../router';
import { requireAuth } from '../middleware/authMiddleware';
import type { LifeOSService } from '../../application/lifeOSService';
import type { VisionService } from '../../application/visionService';
import type { JourneyService } from '../../application/journeyService';
import type { ReflectionService } from '../../application/reflectionService';
import { BadRequestError } from '../../domain/errors';

export function registerLifeOSRoutes(
  router: Router,
  lifeOSService: LifeOSService,
  visionService: VisionService,
  journeyService: JourneyService,
  reflectionService: ReflectionService
): void {
  // 1. Unified Command Center Snapshot
  router.get('/api/v1/life-os/snapshot', requireAuth, async (req, res) => {
    const user = req.user!;
    const snapshot = lifeOSService.getCommandCenterSnapshot(user.accountId);
    res.json(200, snapshot);
  });

  // 2. Personal Vision
  router.get('/api/v1/life-os/vision', requireAuth, async (req, res) => {
    const user = req.user!;
    const vision = visionService.getVision(user.accountId);
    res.json(200, { vision });
  });

  router.put('/api/v1/life-os/vision', requireAuth, async (req, res) => {
    const user = req.user!;
    const { statement, principles, lifeAreas, timeHorizons } = req.body || {};
    const vision = visionService.saveVision(user.accountId, {
      statement,
      principles,
      lifeAreas,
      timeHorizons
    });
    res.json(200, { vision });
  });

  // 3. Journey & Timeline
  router.get('/api/v1/life-os/journey', requireAuth, async (req, res) => {
    const user = req.user!;
    const journey = journeyService.getJourney(user.accountId);
    res.json(200, journey);
  });

  // 4. Life Areas
  router.get('/api/v1/life-os/life-areas', requireAuth, async (req, res) => {
    const user = req.user!;
    const lifeAreas = lifeOSService.getLifeAreasSummary(user.accountId);
    res.json(200, { lifeAreas });
  });

  // 5. Scoreboard Dimensions
  router.get('/api/v1/life-os/scoreboard', requireAuth, async (req, res) => {
    const user = req.user!;
    const scoreboard = lifeOSService.getScoreboardDimensions(user.accountId);
    res.json(200, scoreboard);
  });

  // 6. Next Move Actions (do_it, snooze, change, dismiss)
  router.post('/api/v1/life-os/next-move/action', requireAuth, async (req, res) => {
    const user = req.user!;
    const { action, milestoneId, snoozeMinutes } = req.body || {};

    if (!action || !['do_it', 'snooze', 'change', 'dismiss'].includes(action)) {
      throw new BadRequestError('Invalid action. Must be do_it, snooze, change, or dismiss');
    }

    const nextMove = lifeOSService.handleNextMoveAction(user.accountId, action, {
      milestoneId,
      snoozeMinutes
    });

    res.json(200, { success: true, action, nextMove });
  });

  // 7. Reflections
  router.get('/api/v1/life-os/reflections', requireAuth, async (req, res) => {
    const user = req.user!;
    const period = req.query?.period as any;
    const reflections = reflectionService.getReflections(user.accountId, period);
    res.json(200, { reflections });
  });

  router.post('/api/v1/life-os/reflections', requireAuth, async (req, res) => {
    const user = req.user!;
    const { period, periodKey, wins, challenges, learnings, nextFocus, notes } = req.body || {};

    if (!period || !periodKey) {
      throw new BadRequestError('period and periodKey are required');
    }

    const reflection = reflectionService.saveReflection(user.accountId, {
      period,
      periodKey,
      wins,
      challenges,
      learnings,
      nextFocus,
      notes
    });

    res.json(201, { reflection });
  });
}
