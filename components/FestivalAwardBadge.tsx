import React from 'react';
import { AwardItem } from '../types';
import LaurelIcon from './LaurelIcon';

interface FestivalAwardBadgeProps {
  award: AwardItem;
}

const formatFestivalLines = (award: AwardItem): [string, string, string] | null => {
  const fullText = award.suffixText ? `${award.text} ${award.suffixText}` : award.text;

  // Special case for Nasu Short Film Festival
  if (fullText.includes('나스 쇼트 필름페스티벌')) {
    return ['2026', '나스 쇼트 필름페스티벌', '나스어워드 최우수상'];
  }

  // Special case for Fukuoka Independent Film Festival
  if (fullText.includes('후쿠오카 인디펜던트 영화제')) {
    return ['제18회 · 2026', '후쿠오카 인디펜던트 영화제', '최우수 연기상'];
  }

  // Pattern: Leading edition/year + festival/competition name + award name
  const match = fullText.match(
    /^(제\s*\d+회|\d{2,4}년(?:\s*\d+회)?|\d{4})\s+(.+?(?:영화제|페스티벌|공모전))\s+(.+)$/
  );
  if (match) {
    return [match[1], match[2], match[3]];
  }

  return null;
};

const FestivalAwardBadge: React.FC<FestivalAwardBadgeProps> = ({ award }) => {
  const lines = formatFestivalLines(award);
  const fullText = award.suffixText ? `${award.text} ${award.suffixText}` : award.text;

  return (
    <div className="inline-flex items-center justify-center gap-1.5 md:gap-2 text-yellow-600">
      <LaurelIcon side="left" className="w-7 h-14 md:w-8 md:h-16 flex-shrink-0 text-yellow-600" />
      {lines ? (
        <div className="flex flex-col items-center text-center leading-tight space-y-0.5 py-0.5">
          <span className="text-[10px] md:text-[11px] font-medium text-yellow-600 tracking-wide">
            {lines[0]}
          </span>
          <span className="text-[12px] md:text-[14px] font-bold text-yellow-600 tracking-tight break-keep">
            {lines[1]}
          </span>
          <span className="text-[11px] md:text-[13px] font-bold text-yellow-600 tracking-wide break-keep">
            {lines[2]}
          </span>
        </div>
      ) : (
        <span className="text-[12px] md:text-[13px] font-bold leading-snug break-keep text-yellow-600">
          {fullText}
        </span>
      )}
      <LaurelIcon side="right" className="w-7 h-14 md:w-8 md:h-16 flex-shrink-0 text-yellow-600" />
    </div>
  );
};

export default FestivalAwardBadge;
