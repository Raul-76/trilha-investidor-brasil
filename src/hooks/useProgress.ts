import { useCallback, useMemo } from 'react';
import { ALL_TOPICS, PHASES } from '../data';
import { TopicStatus, UserProgress } from '../types/curriculum';
import { useLocalStorage } from './useLocalStorage';

const INITIAL_PROGRESS: UserProgress = {
  statuses: {},
  quizScores: {},
};

export function useProgress() {
  const [progress, setProgress] = useLocalStorage<UserProgress>(
    'trilha-investidor-progress-v1',
    INITIAL_PROGRESS
  );

  const getStatus = useCallback(
    (topicId: string): TopicStatus => progress.statuses[topicId] ?? 'not_started',
    [progress.statuses]
  );

  const setStatus = useCallback(
    (topicId: string, status: TopicStatus) => {
      setProgress((prev) => ({
        ...prev,
        statuses: {
          ...prev.statuses,
          [topicId]: status,
        },
      }));
    },
    [setProgress]
  );

  const cycleStatus = useCallback(
    (topicId: string) => {
      const order: TopicStatus[] = ['not_started', 'studying', 'completed'];
      const current = progress.statuses[topicId] ?? 'not_started';
      const next = order[(order.indexOf(current) + 1) % order.length];
      setStatus(topicId, next);
    },
    [progress.statuses, setStatus]
  );

  const recordQuizScore = useCallback(
    (topicId: string, score: number, total: number) => {
      setProgress((prev) => ({
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [topicId]: { score, total },
        },
      }));
    },
    [setProgress]
  );

  const markVisited = useCallback(
    (topicId: string) => {
      setProgress((prev) => ({
        ...prev,
        lastVisitedTopicId: topicId,
      }));
    },
    [setProgress]
  );

  const resetProgress = useCallback(() => {
    setProgress(INITIAL_PROGRESS);
  }, [setProgress]);

  const stats = useMemo(() => {
    const totalTopics = ALL_TOPICS.length;
    const stage1Topics = ALL_TOPICS.filter((t) => t.stage === 1);

    let completed = 0;
    let studying = 0;
    let stage1Completed = 0;

    for (const topic of ALL_TOPICS) {
      const st = progress.statuses[topic.id] ?? 'not_started';
      if (st === 'completed') {
        completed++;
        if (topic.stage === 1) stage1Completed++;
      } else if (st === 'studying') {
        studying++;
      }
    }

    const byPhase = Object.fromEntries(
      PHASES.map((phase) => {
        const phaseTotal = phase.topics.length;
        const phaseCompleted = phase.topics.filter(
          (t) => (progress.statuses[t.id] ?? 'not_started') === 'completed'
        ).length;
        const phaseStudying = phase.topics.filter(
          (t) => (progress.statuses[t.id] ?? 'not_started') === 'studying'
        ).length;
        const pct = phaseTotal > 0 ? Math.round((phaseCompleted / phaseTotal) * 100) : 0;
        return [
          phase.id,
          {
            total: phaseTotal,
            completed: phaseCompleted,
            studying: phaseStudying,
            pct,
          },
        ];
      })
    );

    const overallPct = totalTopics > 0 ? Math.round((completed / totalTopics) * 100) : 0;
    const stage1Pct =
      stage1Topics.length > 0 ? Math.round((stage1Completed / stage1Topics.length) * 100) : 0;

    return {
      totalTopics,
      completed,
      studying,
      notStarted: totalTopics - completed - studying,
      overallPct,
      stage1Total: stage1Topics.length,
      stage1Completed,
      stage1Pct,
      byPhase,
    };
  }, [progress.statuses]);

  const nextRecommendedTopic = useMemo(() => {
    const studyingTopic = ALL_TOPICS.find(
      (t) => t.stage === 1 && (progress.statuses[t.id] ?? 'not_started') === 'studying'
    );
    if (studyingTopic) return studyingTopic;

    const firstUnfinished = ALL_TOPICS.find(
      (t) => t.stage === 1 && (progress.statuses[t.id] ?? 'not_started') !== 'completed'
    );
    return firstUnfinished ?? ALL_TOPICS[0];
  }, [progress.statuses]);

  return {
    progress,
    getStatus,
    setStatus,
    cycleStatus,
    recordQuizScore,
    markVisited,
    resetProgress,
    stats,
    nextRecommendedTopic,
  };
}
