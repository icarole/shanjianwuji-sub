import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { IMAGES } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export interface ApplyLeaderFormValues {
  name: string;
  phone: string;
  wechat: string;
  cityAndScene: string;
}

export interface ApplyLeaderPageProps {
  onBack?: () => void;
  onSubmit?: (values: ApplyLeaderFormValues) => void;
}

export const ApplyLeaderPage: React.FC<ApplyLeaderPageProps> = ({ onBack, onSubmit }) => {
  const [name, setName] = useState('陈静怡');
  const [phone, setPhone] = useState('');
  const [wechat, setWechat] = useState('');
  const [cityAndScene, setCityAndScene] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.({ name, phone, wechat, cityAndScene });
  };

  return (
    <div className="min-h-screen max-w-[390px] mx-auto bg-light-surface text-light-on-surface font-body flex flex-col justify-between pb-8">
      <div>
        {/* Minimal Header */}
        <header className="px-4 py-3 bg-light-surface flex items-center justify-between sticky top-0 z-20">
          <button
            type="button"
            onClick={onBack}
            aria-label="返回"
            className="inline-flex items-center justify-center w-[36px] h-[36px] rounded-full bg-light-surface-container-low text-light-on-surface"
          >
            <ArrowLeft className="w-[18px] h-[18px]" />
          </button>
          <h1 className="font-headline text-[17px] leading-[24px] font-semibold text-light-on-surface tracking-widest">
            申请成为团长
          </h1>
          <span className="w-[36px]" />
        </header>

        <main className="px-6 py-3 flex flex-col gap-8">
          {/* Editorial Hero Recruitment Banner */}
          <section className="relative rounded-[24px] overflow-hidden bg-light-primary text-light-on-primary">
            <div className="h-[140px] w-full overflow-hidden">
              <ResilientImage
                src={IMAGES.heroWellness}
                alt="山间主理人招募"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-light-on-surface/85 via-light-on-surface/55 to-light-on-surface/25 p-4 flex flex-col justify-end gap-1">
              <span className="px-2 py-0 rounded-full bg-ghee-gold text-light-on-surface font-mono text-[12px] leading-[16px] font-medium tracking-widest w-fit">
                LEADER PROGRAM
              </span>
              <h2 className="font-headline text-[20px] leading-[28px] font-semibold">
                成为山间物集主理团长
              </h2>
              <p className="font-body text-[12px] leading-[18px] opacity-90">
                共享 15% 选品返佣 · 专属团队雷达 · 直播引流分润
              </p>
            </div>
          </section>

          {/* Clean Tonal Privilege Strip */}
          <section className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-light-surface-container-low rounded-[12px] p-3 flex flex-col gap-1">
              <span className="font-mono text-[15px] leading-[20px] font-semibold text-light-secondary tabular-nums">
                15%
              </span>
              <span className="font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium text-light-on-surface-variant">
                选品返佣
              </span>
            </div>
            <div className="bg-light-surface-container-low rounded-[12px] p-3 flex flex-col gap-1">
              <span className="font-mono text-[15px] leading-[20px] font-semibold text-light-primary">
                雷达
              </span>
              <span className="font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium text-light-on-surface-variant">
                团队数据
              </span>
            </div>
            <div className="bg-light-surface-container-low rounded-[12px] p-3 flex flex-col gap-1">
              <span className="font-mono text-[15px] leading-[20px] font-semibold text-light-tertiary">
                分润
              </span>
              <span className="font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium text-light-on-surface-variant">
                直播引流
              </span>
            </div>
          </section>

          {/* Modern Borderless Tonal Form */}
          <form id="apply-leader-form" onSubmit={handleSubmit} className="flex flex-col gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-on-surface-variant">
                申请人姓名 *
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="请输入真实姓名"
                className="w-full min-h-[48px] px-4 py-2 rounded-[12px] bg-light-surface-container-low border-0 text-[14px] leading-[22px] text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-on-surface-variant">
                联系手机号 *
              </span>
              <input
                type="tel"
                inputMode="numeric"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="用于接收审核与结算通知"
                className="w-full min-h-[48px] px-4 py-2 rounded-[12px] bg-light-surface-container-low border-0 text-[14px] leading-[22px] text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-on-surface-variant">
                微信号 *
              </span>
              <input
                type="text"
                required
                value={wechat}
                onChange={(e) => setWechat(e.target.value)}
                placeholder="方便区域顾问拉您入团长群"
                className="w-full min-h-[48px] px-4 py-2 rounded-[12px] bg-light-surface-container-low border-0 text-[14px] leading-[22px] text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-on-surface-variant">
                常驻城市与分享场景
              </span>
              <input
                type="text"
                value={cityAndScene}
                onChange={(e) => setCityAndScene(e.target.value)}
                placeholder="例如：上海 · 朋友圈与社群分享"
                className="w-full min-h-[48px] px-4 py-2 rounded-[12px] bg-light-surface-container-low border-0 text-[14px] leading-[22px] text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>
          </form>
        </main>
      </div>

      <footer className="px-6 pt-4 flex flex-col gap-2">
        <button
          type="submit"
          form="apply-leader-form"
          className="w-full inline-flex items-center justify-center min-h-[48px] px-6 py-2 rounded-full bg-light-primary text-light-on-primary font-body text-[15px] leading-[20px] tracking-[0.2px] font-medium"
        >
          提交团长申请
        </button>
        <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant text-center">
          预计 1 个工作日内完成审核，通过即可查看商品返佣
        </p>
      </footer>
    </div>
  );
};
