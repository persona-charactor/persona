import type { Router } from '../router';
import type { HabitService } from '../../application/habitService';
import { requireAuth } from '../middleware/authMiddleware';

export function registerHabitRoutes(router: Router, habitService: HabitService): void {
  router.get('/api/v1/habits', requireAuth, async (req, res) => {
    const user = req.user!;
    const habits = habitService.getHabits(user.accountId);
    res.json(200, { habits });
  });

  router.post('/api/v1/habits', requireAuth, async (req, res) => {
    const user = req.user!;
    const habit = habitService.createHabit(user.accountId, req.body || {});
    res.json(201, { habit });
  });

  router.put('/api/v1/habits/:id', requireAuth, async (req, res) => {
    const user = req.user!;
    const habitId = req.params.id || '';
    const updated = habitService.updateHabit(user.accountId, habitId, req.body || {});
    res.json(200, { habit: updated });
  });

  router.delete('/api/v1/habits/:id', requireAuth, async (req, res) => {
    const user = req.user!;
    const habitId = req.params.id || '';
    habitService.deleteHabit(user.accountId, habitId);
    res.json(200, { success: true, message: `Habit ${habitId} deleted` });
  });

  router.post('/api/v1/habits/:id/complete', requireAuth, async (req, res) => {
    const user = req.user!;
    const habitId = req.params.id || '';
    const updated = habitService.completeHabit(user.accountId, habitId);
    res.json(200, { habit: updated });
  });

  router.get('/api/v1/habits/history', requireAuth, async (req, res) => {
    const user = req.user!;
    const days = req.query.days ? parseInt(req.query.days, 10) : 30;
    const history = habitService.getHabitHistory(user.accountId, isNaN(days) ? 30 : days);
    res.json(200, { history });
  });
}
