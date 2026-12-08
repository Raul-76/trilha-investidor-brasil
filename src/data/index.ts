import { fase1 } from './fase1';
import { fase2 } from './fase2';
import { fase3 } from './fase3';
import { fase4 } from './fase4';
import { fase5 } from './fase5';
import { Phase, Topic } from '../types/curriculum';

export const PHASES: Phase[] = [fase1, fase2, fase3, fase4, fase5];

export const ALL_TOPICS: Topic[] = PHASES.flatMap((phase) => phase.topics);

export function getTopicById(topicId: string): Topic | undefined {
  return ALL_TOPICS.find((topic) => topic.id === topicId);
}

export function getPhaseById(phaseId: string): Phase | undefined {
  return PHASES.find((phase) => phase.id === phaseId);
}

export function getPhaseForTopic(topicId: string): Phase | undefined {
  return PHASES.find((phase) => phase.topics.some((topic) => topic.id === topicId));
}

export function getAdjacentTopics(topicId: string): {
  prev?: Topic;
  next?: Topic;
} {
  const index = ALL_TOPICS.findIndex((topic) => topic.id === topicId);
  if (index === -1) return {};
  return {
    prev: index > 0 ? ALL_TOPICS[index - 1] : undefined,
    next: index < ALL_TOPICS.length - 1 ? ALL_TOPICS[index + 1] : undefined,
  };
}
