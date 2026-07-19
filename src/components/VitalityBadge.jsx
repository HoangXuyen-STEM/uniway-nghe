import { VITALITY_BADGES } from '../config';

export default function VitalityBadge({ status }) {
  const badgeInfo = VITALITY_BADGES[status] || VITALITY_BADGES.on_dinh;
  
  return (
    <span className={`inline-flex px-2 py-1 rounded text-xs font-semibold ${badgeInfo.color}`}>
      {badgeInfo.text}
    </span>
  );
}
