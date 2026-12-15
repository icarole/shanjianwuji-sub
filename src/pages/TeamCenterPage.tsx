import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { TEAM_PERIOD_DATA } from '../data/catalog';

export interface TeamCenterPageProps {
  onBack?: () => void;
  onOpenInviteCode?: () => void;
}

export const TeamCenterPage: React.FC<TeamCenterPageProps> = ({
  onBack,
  onOpenInviteCode,
}) => {
  const data = TEAM_PERIOD_DATA.dec;

  return (
    <div className="min-h-screen max-w-[390px] mx-auto bg-light-surface text-light-on-surface font-body flex flex-col pb-8">
      {/* Minimal Header */}
      <header className="px-4 py-3 bg-light-surface flex items-center justify-between sticky top-0 z-20">
        <button
          type="button"
          onClick={onBack}
          aria-label="返回个人中心"
          className="inline-flex items-center justify-center w-[36px] h-[36px] rounded-full bg-light-surface-container-low text-light-on-surface"
        >
          <ArrowLeft className="w-[18px] h-[18px]" />
        </button>
        <h1 className="font-headline text-[17px] leading-[24px] font-semibold text-light-on-surface tracking-widest">
          团队中心
        </h1>
        <button
          type="button"
          onClick={onOpenInviteCode}
          className="px-3 py-1 rounded-full bg-light-surface-container-low font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-primary"
        >
          邀请码
        </button>
      </header>

      <main className="flex-1 px-6 py-3 flex flex-col gap-8">
        {/* Modern KPI Strip */}
        <section className="grid grid-cols-3 gap-2">
          <div className="bg-light-surface-container-low rounded-[16px] p-3 flex flex-col gap-1">
            <span className="font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium text-light-on-surface-variant">
              团队成员
            </span>
            <span className="font-mono text-[15px] leading-[20px] font-semibold text-light-on-surface tabular-nums">
              {data.membersCount} 人
            </span>
          </div>
          <div className="bg-light-surface-container-low rounded-[16px] p-3 flex flex-col gap-1">
            <span className="font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium text-light-on-surface-variant">
              本月团队额
            </span>
            <span className="font-mono text-[15px] leading-[20px] font-semibold text-light-on-surface tabular-nums">
              ¥{data.monthlyGmv.toLocaleString()}
            </span>
          </div>
          <div className="bg-light-surface-container-low rounded-[16px] p-3 flex flex-col gap-1">
            <span className="font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium text-light-on-surface-variant">
              团队贡献奖
            </span>
            <span className="font-mono text-[15px] leading-[20px] font-semibold text-light-secondary tabular-nums">
              +¥{data.teamBonus.toLocaleString()}
            </span>
          </div>
        </section>

        {/* Clean Tonal Team Radar Card */}
        <section className="bg-light-surface-container-low rounded-[24px] p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-[15px] leading-[22px] font-semibold text-light-on-surface">
                团队能力雷达
              </h2>
              <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                综合评分 {data.overallScore} · {data.percentileText}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-light-surface-container-lowest text-light-primary font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium">
              {data.periodLabel}
            </span>
          </div>

          <div className="w-full flex items-center justify-center py-1">
            <svg
              viewBox="-16 0 312 230"
              className="w-full max-w-[300px] h-auto"
              role="img"
              aria-label="团队五维能力雷达图"
            >
              <polygon
                points="140,34 216,89 187,179 93,179 64,89"
                fill="#FFFFFF"
                stroke="#EAEAE6"
                strokeWidth="1"
              />
              <polygon
                points="140,61 191,98 171,158 109,158 89,98"
                fill="none"
                stroke="#EAEAE6"
                strokeWidth="1"
              />
              <polygon
                points="140,88 165,107 156,136 124,136 115,107"
                fill="none"
                stroke="#EAEAE6"
                strokeWidth="1"
              />
              <line x1="140" y1="115" x2="140" y2="34" stroke="#EAEAE6" strokeWidth="1" />
              <line x1="140" y1="115" x2="216" y2="89" stroke="#EAEAE6" strokeWidth="1" />
              <line x1="140" y1="115" x2="187" y2="179" stroke="#EAEAE6" strokeWidth="1" />
              <line x1="140" y1="115" x2="93" y2="179" stroke="#EAEAE6" strokeWidth="1" />
              <line x1="140" y1="115" x2="64" y2="89" stroke="#EAEAE6" strokeWidth="1" />
              <polygon
                points="140,44 205,94 182,172 103,166 75,93"
                fill="rgba(31, 58, 95, 0.16)"
                stroke="#1F3A5F"
                strokeWidth="2"
              />
              <circle cx="140" cy="44" r="3.5" fill="#C75B39" />
              <circle cx="205" cy="94" r="3.5" fill="#C75B39" />
              <circle cx="182" cy="172" r="3.5" fill="#C75B39" />
              <circle cx="103" cy="166" r="3.5" fill="#C75B39" />
              <circle cx="75" cy="93" r="3.5" fill="#C75B39" />
              <text
                x="140"
                y="20"
                textAnchor="middle"
                fill="#1C1C18"
                fontSize="11"
                fontFamily="Noto Sans SC"
              >
                拉新活跃 88
              </text>
              <text
                x="224"
                y="92"
                textAnchor="start"
                fill="#1C1C18"
                fontSize="11"
                fontFamily="Noto Sans SC"
              >
                直播引流 91
              </text>
              <text
                x="196"
                y="198"
                textAnchor="middle"
                fill="#1C1C18"
                fontSize="11"
                fontFamily="Noto Sans SC"
              >
                月度达标 85
              </text>
              <text
                x="84"
                y="198"
                textAnchor="middle"
                fill="#1C1C18"
                fontSize="11"
                fontFamily="Noto Sans SC"
              >
                礼赠分享 76
              </text>
              <text
                x="56"
                y="92"
                textAnchor="end"
                fill="#1C1C18"
                fontSize="11"
                fontFamily="Noto Sans SC"
              >
                复购率 82
              </text>
            </svg>
          </div>
        </section>

        {/* Active Team Members */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-[15px] leading-[22px] font-semibold text-light-on-surface">
              核心团员动态
            </h2>
            <span className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
              按本月贡献排序
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {data.members.map((member) => (
              <div
                key={member.id}
                className="p-3 rounded-[12px] bg-light-surface-container-low flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-[36px] h-[36px] rounded-full flex items-center justify-center font-headline text-[12px] leading-[16px] font-medium ${
                      member.isPrimary
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-high text-light-on-surface'
                    }`}
                  >
                    {member.initial}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-body text-[14px] leading-[20px] font-medium text-light-on-surface">
                      {member.name} · {member.role}
                    </span>
                    <span className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                      {member.metricDetail}
                    </span>
                  </div>
                </div>
                <span className="font-mono text-[12px] leading-[16px] font-medium text-light-secondary tabular-nums">
                  +¥{member.contribution.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
