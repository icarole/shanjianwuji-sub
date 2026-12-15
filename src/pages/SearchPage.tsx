import React, { useMemo, useState } from 'react';
import { ChevronLeft, Search, X } from 'lucide-react';
import { HOT_KEYWORDS, IMAGES, PRODUCTS } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export interface SearchPageProps {
  onBack?: () => void;
  onSelectProduct?: (productId: string) => void;
}

type SortType = 'default' | 'sales' | 'price';

export const SearchPage: React.FC<SearchPageProps> = ({ onBack, onSelectProduct }) => {
  const [query, setQuery] = useState('藏香');
  const [sortBy, setSortBy] = useState<SortType>('default');
  const [priceAsc, setPriceAsc] = useState(true);

  const filteredProducts = useMemo(() => {
    const q = query.trim();
    const list = PRODUCTS.filter((p) => {
      if (!q) return true;
      const hay = `${p.name} ${p.spec} ${p.tags.join(' ')}`;
      return hay.includes(q);
    });

    if (sortBy === 'sales') {
      return [...list].sort((a, b) => b.sales - a.sales);
    }
    if (sortBy === 'price') {
      return [...list].sort((a, b) => (priceAsc ? a.price - b.price : b.price - a.price));
    }
    return list;
  }, [query, sortBy, priceAsc]);

  const handleSort = (type: SortType) => {
    if (type === 'price' && sortBy === 'price') {
      setPriceAsc((prev) => !prev);
    } else {
      setSortBy(type);
    }
  };

  return (
    <div className="min-h-screen max-w-[390px] mx-auto bg-light-surface text-light-on-surface font-body flex flex-col pb-8">
      {/* Contextual Search Header */}
      <header className="px-4 py-3 bg-light-surface sticky top-0 z-20 flex items-center gap-2 border-b border-light-outline-variant">
        <button
          type="button"
          onClick={onBack}
          aria-label="返回"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface shrink-0 hover:bg-light-surface-container-low transition-colors duration-150"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex-1 flex items-center gap-2 bg-light-surface-container-low rounded-full px-3 py-1 border border-light-outline-variant focus-within:border-light-primary transition-colors duration-150"
        >
          <Search className="w-[18px] h-[18px] text-light-on-surface-variant shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜寻藏地风物、功效或礼盒"
            aria-label="搜索风物"
            className="w-full bg-transparent border-0 p-0 text-[14px] leading-[22px] text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
          />
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="清空"
            className="inline-flex items-center justify-center w-6 h-6 rounded-full text-light-on-surface-variant hover:text-light-on-surface shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        <button
          type="button"
          onClick={() => setQuery((prev) => prev.trim())}
          className="shrink-0 font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-primary px-1 py-1"
        >
          搜索
        </button>
      </header>

      <main className="flex-1 px-4 py-4 flex flex-col gap-6">
        {/* Recent & Hot Keywords */}
        <section aria-label="推荐搜索" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-on-surface-variant">
              高原热搜
            </h2>
            <span className="font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium text-light-on-surface-variant">
              点击快速筛选
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {HOT_KEYWORDS.map((kw) => {
              const active = kw.query === query.trim();
              return (
                <button
                  key={kw.label}
                  type="button"
                  onClick={() => setQuery(kw.query)}
                  className={`px-3 py-1 rounded-full font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium transition-colors duration-150 ${
                    active
                      ? 'bg-light-primary-container text-light-on-primary-container'
                      : kw.query === ''
                      ? 'bg-light-surface-container-low text-light-on-surface-variant'
                      : 'bg-light-surface-container-low text-light-on-surface'
                  }`}
                >
                  {kw.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Results Header & Sort */}
        <section aria-label="检索结果" className="flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-2">
            <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
              共寻见{' '}
              <span className="font-mono text-[12px] leading-[16px] font-medium text-light-on-surface tabular-nums">
                {filteredProducts.length}
              </span>{' '}
              件风物
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleSort('default')}
                className={`font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium ${
                  sortBy === 'default' ? 'text-light-primary' : 'text-light-on-surface-variant'
                }`}
              >
                综合
              </button>
              <button
                type="button"
                onClick={() => handleSort('sales')}
                className={`font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium ${
                  sortBy === 'sales' ? 'text-light-primary' : 'text-light-on-surface-variant'
                }`}
              >
                销量
              </button>
              <button
                type="button"
                onClick={() => handleSort('price')}
                className={`font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium ${
                  sortBy === 'price' ? 'text-light-primary' : 'text-light-on-surface-variant'
                }`}
              >
                价格
              </button>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 items-stretch">
              {filteredProducts.map((product) => (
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
                      <h3 className="font-headline text-[14px] leading-[20px] font-medium text-light-on-surface text-balance">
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
          ) : (
            <div className="flex flex-col items-center text-center py-8 px-4 gap-3 bg-light-surface-container-low rounded-[16px]">
              <div className="w-40 h-28 overflow-hidden rounded-[12px] bg-light-surface-container">
                <ResilientImage
                  src={IMAGES.emptyMountain}
                  alt="山间云雾"
                  className="w-full h-full object-cover"
                  fallbackLabel="山间云雾"
                />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-[17px] leading-[24px] font-semibold text-light-on-surface">
                  未寻见相关风物
                </h3>
                <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant text-pretty">
                  山风尚静，试试搜索「藏香」「野蜜」或浏览全部分类。
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="px-6 py-2 rounded-full bg-light-primary text-light-on-primary font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium"
              >
                查看全部风物
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
