import type { Router } from '../router';
import type { GoalService } from '../../application/goalService';
import { requireAuth } from '../middleware/authMiddleware';

export function registerGoalRoutes(router: Router, goalService: GoalService): void {
  router.get('/api/v1/goals', requireAuth, async (req, res) => {
    const user = req.user!;
    const goals = goalService.getGoals(user.accountId);
    res.json(200, { goals });
  });

  router.post('/api/v1/goals', requireAuth, async (req, res) => {
    const user = req.user!;
    const goal = goalService.createGoal(user.accountId, req.body || {});
    res.json(201, { goal });
  });

  router.put('/api/v1/goals/:id', requireAuth, async (req, res) => {
    const user = req.user!;
    const goalId = req.params.id || '';
    const updated = goalService.updateGoal(user.accountId, goalId, req.body || {});
    res.json(200, { goal: updated });
  });

  router.delete('/api/v1/goals/:id', requireAuth, async (req, res) => {
    const user = req.user!;
    const goalId = req.params.id || '';
    goalService.deleteGoal(user.accountId, goalId);
    res.json(200, { success: true, message: `Goal ${goalId} deleted` });
  });

  router.post('/api/v1/goals/:id/milestones', requireAuth, async (req, res) => {
    const user = req.user!;
    const goalId = req.params.id || '';
    const { title, dueDate } = req.body || {};
    const milestone = goalService.addMilestone(user.accountId, goalId, title, dueDate);
    res.json(201, { milestone });
  });

  router.post('/api/v1/goals/:id/milestones/:milestoneId/toggle', requireAuth, async (req, res) => {
    const user = req.user!;
    const id = req.params.id || '';
    const milestoneId = req.params.milestoneId || '';
    const milestone = goalService.toggleMilestone(user.accountId, id, milestoneId);
    res.json(200, { milestone });
  });
}
