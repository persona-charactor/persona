import type { Router } from '../router';
import type { ActivityService } from '../../application/activityService';
import type { AnalyticsService } from '../../application/analyticsService';
import type { SignalDetectionService } from '../../application/signalDetectionService';
import type { InsightService } from '../../application/insightService';
import type { RecommendationService } from '../../application/recommendationService';
import type { PersonalizationService } from '../../application/personalizationService';
import type { AdaptivePlanningService } from '../../application/adaptivePlanningService';
import { requireAuth } from '../middleware/authMiddleware';

export interface AdaptiveRoutesDependencies {
  activityService: ActivityService;
  analyticsService: AnalyticsService;
  signalDetectionService: SignalDetectionService;
  insightService: InsightService;
  recommendationService: RecommendationService;
  personalizationService: PersonalizationService;
  adaptivePlanningService: AdaptivePlanningService;
}

export function registerAdaptiveRoutes(
  router: Router,
  deps: AdaptiveRoutesDependencies
): void {
  const {
    activityService,
    analyticsService,
    signalDetectionService,
    insightService,
    recommendationService,
    personalizationService,
    adaptivePlanningService
  } = deps;

  // 1. Record Activity Events (Batch / Single with idempotency)
  router.post('/api/v1/activity/events', requireAuth, async (req, res) => {
    const user = req.user!;
    const body = req.body || {};
    const eventsInput = Array.isArray(body.events) ? body.events : [body];

    const recorded = activityService.recordEvents(
      eventsInput.map((e: any) => ({
        accountId: user.accountId,
        eventType: e.eventType,
        entityId: e.entityId,
        source: e.source || 'client',
        metadata: e.metadata,
        timestamp: e.timestamp
      }))
    );

    res.json(201, { recorded: recorded.length, events: recorded });
  });

  // 2. Get Activity Events
  router.get('/api/v1/activity/events', requireAuth, async (req, res) => {
    const user = req.user!;
    const limit = req.query.limit ? parseInt(req.query.limit, 10) : 50;
    const events = activityService.getRecentEvents(user.accountId, { limit });
    res.json(200, { events });
  });

  // 3. Purge / Wipe Activity Data (Privacy & GDPR compliance)
  router.delete('/api/v1/activity', requireAuth, async (req, res) => {
    const user = req.user!;
    activityService.purgeActivity(user.accountId);
    res.json(200, { success: true, message: 'All activity records deleted.' });
  });

  // 4. Export Activity Data (Data Portability)
  router.get('/api/v1/activity/export', requireAuth, async (req, res) => {
    const user = req.user!;
    const events = activityService.getRecentEvents(user.accountId, { limit: 1000 });
    res.json(200, { accountId: user.accountId, exportedAt: new Date().toISOString(), events });
  });

  // 5. Deterministic Analytics Report
  router.get('/api/v1/adaptive/analytics', requireAuth, async (req, res) => {
    const user = req.user!;
    const windowDays = req.query.windowDays ? parseInt(req.query.windowDays, 10) : 7;
    const report = analyticsService.calculateReport(user.accountId, windowDays);
    res.json(200, { report });
  });

  // 6. Growth Signals
  router.get('/api/v1/adaptive/signals', requireAuth, async (req, res) => {
    const user = req.user!;
    const windowDays = req.query.windowDays ? parseInt(req.query.windowDays, 10) : 7;
    const report = analyticsService.calculateReport(user.accountId, windowDays);
    const signals = signalDetectionService.detectSignals(user.accountId, report);
    res.json(200, { signals });
  });

  // 7. Insights
  router.get('/api/v1/adaptive/insights', requireAuth, async (req, res) => {
    const user = req.user!;
    const includeDismissed = req.query.includeDismissed === 'true';
    const report = analyticsService.calculateReport(user.accountId, 7);
    const signals = signalDetectionService.detectSignals(user.accountId, report);
    const generated = insightService.generateInsights(user.accountId, report, signals);
    const allInsights = insightService.getInsights(user.accountId, includeDismissed);
    res.json(200, { insights: allInsights.length ? allInsights : generated });
  });

  // 8. Dismiss Insight
  router.post('/api/v1/adaptive/insights/:id/dismiss', requireAuth, async (req, res) => {
    const user = req.user!;
    const id = req.params.id || '';
    insightService.dismissInsight(id, user.accountId);
    res.json(200, { success: true, message: `Insight ${id} dismissed` });
  });

  // 9. Recommendations
  router.get('/api/v1/adaptive/recommendations', requireAuth, async (req, res) => {
    const user = req.user!;
    const status = req.query.status as any;
    const report = analyticsService.calculateReport(user.accountId, 7);
    const signals = signalDetectionService.detectSignals(user.accountId, report);
    recommendationService.generateRecommendations(user.accountId, report, signals);
    const rawRecommendations = recommendationService.getRecommendations(user.accountId, status);
    const filtered = personalizationService.filterRecommendations(rawRecommendations);
    res.json(200, { recommendations: filtered });
  });

  // 10. Accept Recommendation
  router.post('/api/v1/adaptive/recommendations/:id/accept', requireAuth, async (req, res) => {
    const user = req.user!;
    const id = req.params.id || '';
    try {
      const accepted = recommendationService.acceptRecommendation(id, user.accountId);
      res.json(200, { success: true, recommendation: accepted });
    } catch (err) {
      res.json(404, { error: { code: 'NOT_FOUND', message: err instanceof Error ? err.message : 'Not found' } });
    }
  });

  // 11. Reject Recommendation
  router.post('/api/v1/adaptive/recommendations/:id/reject', requireAuth, async (req, res) => {
    const user = req.user!;
    const id = req.params.id || '';
    const { reason } = req.body || {};
    try {
      const rejected = recommendationService.rejectRecommendation(id, user.accountId, reason);
      res.json(200, { success: true, recommendation: rejected });
    } catch (err) {
      res.json(404, { error: { code: 'NOT_FOUND', message: err instanceof Error ? err.message : 'Not found' } });
    }
  });

  // 12. Dismiss Recommendation
  router.post('/api/v1/adaptive/recommendations/:id/dismiss', requireAuth, async (req, res) => {
    const user = req.user!;
    const id = req.params.id || '';
    recommendationService.dismissRecommendation(id, user.accountId);
    res.json(200, { success: true, message: `Recommendation ${id} dismissed` });
  });

  // 13. Recommendation Feedback
  router.post('/api/v1/adaptive/recommendations/:id/feedback', requireAuth, async (req, res) => {
    const user = req.user!;
    const id = req.params.id || '';
    const { feedback, notes } = req.body || {};
    try {
      recommendationService.recordFeedback(id, user.accountId, feedback, notes);
      res.json(200, { success: true, message: 'Feedback recorded' });
    } catch (err) {
      res.json(404, { error: { code: 'NOT_FOUND', message: err instanceof Error ? err.message : 'Not found' } });
    }
  });

  // 14. Next Move
  router.get('/api/v1/adaptive/next-move', requireAuth, async (req, res) => {
    const user = req.user!;
    const nextMove = adaptivePlanningService.getNextMove(user.accountId);
    res.json(200, { nextMove });
  });

  // 15. Daily Plan
  router.get('/api/v1/adaptive/daily-plan', requireAuth, async (req, res) => {
    const user = req.user!;
    const planDate = req.query.date || new Date().toISOString().slice(0, 10);
    const plan = adaptivePlanningService.getDailyPlan(user.accountId, planDate);
    res.json(200, { plan });
  });

  router.post('/api/v1/adaptive/daily-plan', requireAuth, async (req, res) => {
    const user = req.user!;
    const { planDate, topPriorityTitle, plannedMissionIds, plannedHabitIds, status, reflectionNotes } = req.body || {};
    const targetDate = planDate || new Date().toISOString().slice(0, 10);
    const plan = adaptivePlanningService.createOrUpdateDailyPlan(user.accountId, targetDate, {
      topPriorityTitle,
      plannedMissionIds,
      plannedHabitIds,
      status,
      reflectionNotes
    });
    res.json(200, { plan });
  });

  // 16. Weekly Review
  router.get('/api/v1/adaptive/weekly-review', requireAuth, async (req, res) => {
    const user = req.user!;
    const review = adaptivePlanningService.getWeeklyReview(user.accountId);
    res.json(200, { review });
  });
}
