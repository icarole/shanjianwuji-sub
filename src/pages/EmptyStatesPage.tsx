import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { IMAGES, PRODUCTS } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export interface EmptyStatesPageProps {
  onBack?: () => void;
  onGoToBrowse?: () => void;
  onGoToSearch?: () => void;
  onGoToGiftRecords?: () => void;
  onSelectProduct?: (productId: string) => void;
}

type EmptyTab = 'bag' | 'order' | 'search';

export const EmptyStatesPage: React.FC<EmptyStatesPageProps> = ({
  onBack,
  onGoToBrowse,
  onGoToSearch,
  onGoToGiftRecords,
  onSelectProduct,
}) => {
  const [activeTab, setActiveTab] = useState<EmptyTab>('bag');
  const recommended = [PRODUCTS[4], PRODUCTS[2]];

  return (
    <div className="min-h-screen max-w-[390px] mx-auto bg-light-surface text-light-on-surface font-body flex flex-col pb-8">
      {/* Contextual Header */}
      <header className="px-4 py-3 bg-light-surface sticky top-0 z-20 flex items-center justify-between border-b border-light-outline-variant">
        <button
          type="button"
          onClick={onBack}
          aria-label="返回"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-150"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="font-headline text-[17px] leading-[24px] font-semibold text-light-on-surface">
          空状态规范
        </h1>
        <span className="w-9 h-9" aria-hidden="true" />
      </header>

      {/* State Switcher Tabs */}
      <div className="px-4 py-3">
        <div
          role="tablist"
          aria-label="空状态场景切换"
          className="grid grid-cols-3 gap-1 p-1 rounded-full bg-light-surface-container-low"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'bag'}
            onClick={() => setActiveTab('bag')}
            className={`py-2 px-3 rounded-full font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium transition-colors duration-150 ${
              activeTab === 'bag'
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface-variant'
            }`}
          >
            空购物袋
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'order'}
            onClick={() => setActiveTab('order')}
            className={`py-2 px-3 rounded-full font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium transition-colors duration-150 ${
              activeTab === 'order'
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface-variant'
            }`}
          >
            空订单
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'search'}
            onClick={() => setActiveTab('search')}
            className={`py-2 px-3 rounded-full font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium transition-colors duration-150 ${
              activeTab === 'search'
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface-variant'
            }`}
          >
            搜索无果
          </button>
        </div>
      </div>

      <main className="flex-1 px-4 flex flex-col gap-6">
        {/* Panel 1: Empty Shopping Bag */}
        {activeTab === 'bag' && (
          <section
            role="tabpanel"
            className="flex flex-col items-center text-center py-6 px-4 gap-4 bg-light-surface-container-low rounded-[24px]"
          >
            <div className="w-48 h-32 overflow-hidden rounded-[16px] bg-light-surface-container">
              <ResilientImage
                src={IMAGES.emptyMountain}
                alt="山间云雾"
                className="w-full h-full object-cover"
                fallbackLabel="山间云雾"
              />
            </div>
            <div className="flex flex-col gap-1 max-w-[260px]">
              <h2 className="font-headline text-[17px] leading-[24px] font-semibold text-light-on-surface text-balance">
                山风尚静，购物袋还是空的
              </h2>
              <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant text-balance">
                好物需慢慢拣选，去挑一份日常调养。
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToBrowse}
              className="inline-flex items-center justify-center min-h-[44px] px-8 rounded-full bg-light-primary text-light-on-primary font-body text-[15px] leading-[20px] tracking-[0.2px] font-medium"
            >
              去逛逛风物
            </button>
          </section>
        )}

        {/* Panel 2: Empty Orders */}
        {activeTab === 'order' && (
          <section
            role="tabpanel"
            className="flex flex-col items-center text-center py-6 px-4 gap-4 bg-light-surface-container-low rounded-[24px]"
          >
            <div className="w-48 h-32 overflow-hidden rounded-[16px] bg-light-surface-container">
              <ResilientImage
                src={IMAGES.emptyMountain}
                alt="山间云雾"
                className="w-full h-full object-cover"
                fallbackLabel="山间云雾"
              />
            </div>
            <div className="flex flex-col gap-1 max-w-[260px]">
              <h2 className="font-headline text-[17px] leading-[24px] font-semibold text-light-on-surface text-balance">
                山风尚静，暂无相关订单
              </h2>
              <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant text-pretty">
                当前状态下没有待处理的包裹，也可去看看送礼记录。
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onGoToBrowse}
                className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-light-primary text-light-on-primary font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium"
              >
                浏览好物
              </button>
              <button
                type="button"
                onClick={onGoToGiftRecords}
                className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-light-surface text-light-on-surface border border-light-outline-variant font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium"
              >
                礼赠记录
              </button>
            </div>
          </section>
        )}

        {/* Panel 3: Empty Search */}
        {activeTab === 'search' && (
          <section
            role="tabpanel"
            className="flex flex-col items-center text-center py-6 px-4 gap-4 bg-light-surface-container-low rounded-[24px]"
          >
            <div className="w-48 h-32 overflow-hidden rounded-[16px] bg-light-surface-container">
              <ResilientImage
                src={IMAGES.emptyMountain}
                alt="山间云雾"
                className="w-full h-full object-cover"
                fallbackLabel="山间云雾"
              />
            </div>
            <div className="flex flex-col gap-1 max-w-[260px]">
              <h2 className="font-headline text-[17px] leading-[24px] font-semibold text-light-on-surface text-balance">
                未寻见相关风物
              </h2>
              <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant text-pretty">
                换个关键词试试，或按助眠、暖身、礼赠等用途筛选。
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToSearch}
              className="inline-flex items-center justify-center min-h-[44px] px-8 rounded-full bg-light-primary text-light-on-primary font-body text-[15px] leading-[20px] tracking-[0.2px] font-medium"
            >
              重新搜索
            </button>
          </section>
        )}

        {/* Curated Recommendations Below Empty State */}
        <section aria-label="高原常备推荐" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-[17px] leading-[24px] font-semibold text-light-on-surface">
              高原常备 · 猜你喜欢
            </h2>
            <button
              type="button"
              onClick={onGoToBrowse}
              className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-primary"
            >
              全部风物
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 items-stretch">
            {recommended.map((product) => (
              <a
                key={product.id}
                href={`#product-${product.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectProduct?.(product.id);
                }}
                className="flex flex-col gap-2 bg-light-surface-container-low rounded-[12px] p-2 h-full"
              >
                <div className="aspect-square w-full overflow-hidden rounded-[4px] bg-light-surface-container">
                  <ResilientImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-1 flex-1 justify-between pt-1">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-[14px] leading-[20px] font-medium text-light-on-surface">
                      {product.name}
                    </h3>
                    <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                      {product.spec}
                    </p>
                  </div>
                  <div className="flex items-baseline gap-1 flex-wrap pt-1">
                    <span className="font-mono text-[15px] leading-[20px] font-semibold text-light-on-surface tabular-nums">
                      ¥{product.price}
                    </span>
                    <span className="px-1 py-0 rounded-[4px] bg-light-secondary-container text-light-secondary font-mono text-[11px] leading-[14px] font-medium tabular-nums">
                      返 ¥{product.commission.toFixed(1)}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
