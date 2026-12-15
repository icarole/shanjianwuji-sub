import React, { useMemo, useState } from 'react';
import { ArrowLeft, Check, Download, QrCode } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export interface MaterialsPageProps {
  onBack?: () => void;
  onSaveProductCode?: (productId: string) => void;
  onSavePoster?: (productId: string) => void;
}

const QrIconSvg: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm13-2h3v2h-3v-2zm-5 0h3v3h-3v-3zm3 3h3v3h-3v-3zm-3 3h3v2h-3v-2zm5 0h3v2h-3v-2z" />
  </svg>
);

export const MaterialsPage: React.FC<MaterialsPageProps> = ({
  onBack,
  onSaveProductCode,
  onSavePoster,
}) => {
  const posterTemplates = useMemo(() => PRODUCTS.filter((p) => p.hasPoster), []);
  const [selectedId, setSelectedId] = useState<string>(posterTemplates[0]?.id || 'incense');

  const activeTemplate =
    posterTemplates.find((p) => p.id === selectedId) || posterTemplates[0];

  return (
    <div className="min-h-screen max-w-[390px] mx-auto bg-light-surface text-light-on-surface font-body flex flex-col pb-[88px]">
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
          画报素材
        </h1>
        <span className="w-[36px]" />
      </header>

      <main className="flex-1 px-6 py-3 flex flex-col gap-8">
        {/* Featured Editorial Poster Canvas */}
        <section aria-label="海报预览" className="relative rounded-[24px] overflow-hidden bg-light-surface-container">
          <div className="aspect-[4/5] w-full">
            <ResilientImage
              src={activeTemplate.image}
              alt={`${activeTemplate.name}海报`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-light-on-surface/85 via-light-on-surface/20 to-transparent flex flex-col justify-between p-4">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium">
                {activeTemplate.posterBadge}
              </span>
              <span className="px-3 py-1 rounded-full bg-ghee-gold text-light-on-surface font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium">
                含专属码
              </span>
            </div>
            <div className="flex items-end justify-between gap-3 text-light-on-primary">
              <div className="flex flex-col gap-1">
                <p className="font-headline text-[20px] leading-[28px] font-semibold">
                  {activeTemplate.posterHeadline}
                </p>
                <p className="font-body text-[12px] leading-[18px] opacity-90">
                  {activeTemplate.posterQuote}
                </p>
                <span className="font-mono text-[12px] leading-[16px] font-medium opacity-85 tabular-nums">
                  {activeTemplate.posterSub}
                </span>
              </div>
              <div className="w-[44px] h-[44px] rounded-[12px] bg-light-surface-container-lowest text-light-primary flex items-center justify-center shrink-0">
                <QrIconSvg className="w-6 h-6" />
              </div>
            </div>
          </div>
        </section>

        {/* Clean Poster Template Grid */}
        <section aria-label="海报模板库" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-[15px] leading-[22px] font-semibold text-light-on-surface">
              选择推广画报
            </h2>
            <span className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
              4 套模板
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {posterTemplates.map((tpl) => {
              const selected = tpl.id === activeTemplate.id;
              return (
                <article
                  key={tpl.id}
                  onClick={() => setSelectedId(tpl.id)}
                  className="flex flex-col gap-2 cursor-pointer"
                >
                  <div
                    className={`aspect-[3/4] overflow-hidden relative rounded-[16px] ${
                      selected
                        ? 'ring-2 ring-light-primary'
                        : 'bg-light-surface-container-low'
                    }`}
                  >
                    <ResilientImage
                      src={tpl.image}
                      alt={`${tpl.templateName}模板`}
                      className="w-full h-full object-cover"
                    />
                    {selected && (
                      <span className="absolute top-2 right-2 w-[24px] h-[24px] rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
                        <Check className="w-[14px] h-[14px]" />
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col">
                    <p className="font-headline text-[14px] leading-[20px] font-medium text-light-on-surface">
                      {tpl.templateName}
                    </p>
                    <p className="font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium text-light-on-surface-variant">
                      {tpl.templateTag}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      {/* Bottom Pill Action Bar */}
      <footer className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-light-surface-container-lowest border-t border-light-outline-variant px-6 py-3 z-30 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onSaveProductCode?.(activeTemplate.id)}
          className="inline-flex items-center justify-center gap-1 min-h-[44px] rounded-full bg-light-surface-container-low text-light-on-surface font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium"
        >
          <QrCode className="w-4 h-4" aria-hidden="true" />
          <span>保存商品码</span>
        </button>
        <button
          type="button"
          onClick={() => onSavePoster?.(activeTemplate.id)}
          className="inline-flex items-center justify-center gap-1 min-h-[44px] rounded-full bg-light-primary text-light-on-primary font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>保存高清海报</span>
        </button>
      </footer>
    </div>
  );
};
