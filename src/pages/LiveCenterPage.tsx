import React from 'react';
import { ArrowLeft, QrCode } from 'lucide-react';
import { LIVE_SESSIONS } from '../data/catalog';

export interface LiveCenterPageProps {
  onBack?: () => void;
  onGeneratePoster?: () => void;
}

export const LiveCenterPage: React.FC<LiveCenterPageProps> = ({
  onBack,
  onGeneratePoster,
}) => {
  return (
    <div className="min-h-screen max-w-[390px] mx-auto bg-light-surface text-light-on-surface font-body flex flex-col justify-between pb-8">
      <div>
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
            直播中心
          </h1>
          <span className="w-[36px]" />
        </header>

        <main className="px-6 py-3 flex flex-col gap-8">
          {/* High-Contrast Dark Indigo Live Analytics Hero */}
          <section className="bg-light-primary text-light-on-primary rounded-[24px] p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium opacity-80">
                直播间引流数据总览
              </span>
              <span className="px-3 py-1 rounded-full bg-light-on-primary/15 text-light-on-primary font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium">
                近 30 天
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="bg-light-on-primary/10 rounded-[16px] p-3 flex flex-col gap-1">
                <span className="font-body text-[12px] leading-[18px] opacity-80">
                  我拉入直播间
                </span>
                <span className="font-mono text-[17px] leading-[24px] font-semibold tabular-nums">
                  128 人
                </span>
                <span className="font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium opacity-75 tabular-nums">
                  昨日新增 +14 人
                </span>
              </div>
              <div className="bg-light-on-primary/10 rounded-[16px] p-3 flex flex-col gap-1">
                <span className="font-body text-[12px] leading-[18px] opacity-80">
                  直播引流收益
                </span>
                <span className="font-mono text-[17px] leading-[24px] font-semibold text-ghee-gold-soft tabular-nums">
                  ¥1,842.60
                </span>
                <span className="font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium opacity-75 tabular-nums">
                  待结算 ¥264.00
                </span>
              </div>
            </div>
          </section>

          {/* Clean Session Breakdown */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-[15px] leading-[22px] font-semibold text-light-on-surface">
                场次引流与收益明细
              </h2>
              <span className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                共 {LIVE_SESSIONS.length} 场
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {LIVE_SESSIONS.map((session) => (
                <article
                  key={session.id}
                  className="rounded-[16px] p-4 flex flex-col gap-2 bg-light-surface-container-low"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[12px] leading-[16px] font-medium text-light-on-surface-variant tabular-nums">
                      {session.date}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium ${
                        session.status === '已结算'
                          ? 'bg-success-soft text-success'
                          : 'bg-light-tertiary-container text-light-on-tertiary-container'
                      }`}
                    >
                      {session.status}
                    </span>
                  </div>
                  <h3 className="font-headline text-[14px] leading-[20px] font-medium text-light-on-surface">
                    {session.title}
                  </h3>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-body text-[12px] leading-[18px] text-light-on-surface-variant tabular-nums">
                      拉入 {session.invitedCount} 人 · 成交 {session.ordersCount} 单
                    </span>
                    <span className="font-mono text-[15px] leading-[20px] font-semibold text-light-secondary tabular-nums">
                      +¥{session.revenue.toFixed(2)}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      </div>

      <footer className="px-6 pt-4">
        <button
          type="button"
          onClick={onGeneratePoster}
          className="w-full inline-flex items-center justify-center gap-1 min-h-[48px] px-6 py-2 rounded-full bg-light-primary text-light-on-primary font-body text-[15px] leading-[20px] tracking-[0.2px] font-medium"
        >
          <QrCode className="w-[18px] h-[18px]" aria-hidden="true" />
          <span>生成直播间专属邀请海报</span>
        </button>
      </footer>
    </div>
  );
};
