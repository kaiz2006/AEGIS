import { DetectionEvent, ScoredAlert } from './rules.types';
export declare class RulesEngine {
    evaluate(event: DetectionEvent): ScoredAlert | null;
}
