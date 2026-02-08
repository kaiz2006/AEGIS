"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RulesEngine = void 0;
const common_1 = require("@nestjs/common");
let RulesEngine = class RulesEngine {
    evaluate(event) {
        const reasons = [];
        let base = 0;
        switch (event.type) {
            case 'WEAPON_DETECTED':
                base = 80;
                reasons.push('Weapon detected');
                if (event.attributes && event.attributes.isBrandished) {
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
        const severity = base >= 90 ? 'CRITICAL' : base >= 75 ? 'HIGH' : base >= 55 ? 'MEDIUM' : 'LOW';
        reasons.push(`Confidence factor ${confidenceFactor.toFixed(1)}`);
        return {
            type: event.type,
            severity,
            score: base,
            reason: reasons,
        };
    }
};
exports.RulesEngine = RulesEngine;
exports.RulesEngine = RulesEngine = __decorate([
    (0, common_1.Injectable)()
], RulesEngine);
//# sourceMappingURL=rules.engine.js.map