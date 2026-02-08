import { Injectable } from '@nestjs/common';
import { DetectionEvent, ScoredAlert } from './rules.types';

@Injectable()
export class RulesEngine {
  evaluate(event: DetectionEvent): ScoredAlert | null {
    const reasons: string[] = [];
    let base = 0;

    switch (event.type) {
      case 'WEAPON_DETECTED':
        base = 80;
        reasons.push('Weapon detected');
        if (event.attributes && (event.attributes as any).isBrandished) {
          base += 15;
          reasons.push('Weapon brandished');
        }
        break;
      case 'STAMPede_RISK':
        base = 70;
        reasons.push('Abnormal crowd motion');
        break;
      case 'WATCHLIST_MATCH':
        base = 75;
        reasons.push('Watchlist match');
        break;
      case 'ABANDONED_OBJECT':
        base = 50;
        reasons.push('Unattended object');
        break;
      case 'TIME_RESTRICTED_ZONE_VIOLATION':
        base = 60;
        reasons.push('Zone violation');
        break;
      default:
        return null;
    }

    const confidenceFactor = event.confidence * 20;
    base += confidenceFactor;

    const severity: ScoredAlert['severity'] =
      base >= 90 ? 'CRITICAL' : base >= 75 ? 'HIGH' : base >= 55 ? 'MEDIUM' : 'LOW';

    reasons.push(`Confidence factor ${confidenceFactor.toFixed(1)}`);

    return {
      type: event.type,
      severity,
      score: base,
      reason: reasons,
    };
  }
}

