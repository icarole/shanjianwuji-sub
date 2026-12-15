import React, { useState } from 'react';
import { ArrowLeft, MapPin, ChevronRight, Plus } from 'lucide-react';
import { INITIAL_ADDRESSES } from '../data/catalog';
import type { ShippingAddress } from '../types';

export interface AddressListPageProps {
  onBack?: () => void;
  onAddAddress?: () => void;
  onEditAddress?: (address: ShippingAddress) => void;
  onImportWechatAddress?: () => void;
}

export const AddressListPage: React.FC<AddressListPageProps> = ({
  onBack,
  onAddAddress,
  onEditAddress,
  onImportWechatAddress,
}) => {
  const [addresses, setAddresses] = useState<ShippingAddress[]>(INITIAL_ADDRESSES);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleSetDefault = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  const handleCopy = async (addr: ShippingAddress) => {
    try {
      await navigator.clipboard.writeText(`${addr.recipient} ${addr.phone} ${addr.detail}`);
    } catch {
      // Clipboard fallback
    }
    setCopiedId(addr.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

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
            常用收货地址
          </h1>
          <span className="w-[36px]" />
        </header>

        <main className="px-6 py-3 flex flex-col gap-4">
          {/* WeChat Address Quick Import */}
          <button
            type="button"
            onClick={onImportWechatAddress}
            className="w-full flex items-center justify-between px-4 py-3 rounded-[16px] bg-light-surface-container-low"
          >
            <span className="inline-flex items-center gap-2 font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-primary">
              <MapPin className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>一键导入微信收货地址</span>
            </span>
            <ChevronRight className="w-[18px] h-[18px] text-light-on-surface-variant" aria-hidden="true" />
          </button>

          {/* Address Cards */}
          {addresses.map((addr) => (
            <article
              key={addr.id}
              className="bg-light-surface-container-low rounded-[24px] p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-headline text-[15px] leading-[22px] font-semibold text-light-on-surface">
                    {addr.recipient}
                  </span>
                  <span className="font-mono text-[12px] leading-[16px] font-medium text-light-on-surface-variant tabular-nums">
                    {addr.phone}
                  </span>
                </div>
                {addr.isDefault && (
                  <span className="px-2 py-0 rounded-full bg-light-primary-container text-light-on-primary-container font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium">
                    默认
                  </span>
                )}
              </div>

              <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant text-pretty">
                {addr.detail}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                {addr.isDefault ? (
                  <span className="font-body text-[11px] leading-[14px] tracking-[0.2px] font-medium text-light-on-surface-variant">
                    {addr.deliveryNote}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSetDefault(addr.id)}
                    className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-primary"
                  >
                    设为默认地址
                  </button>
                )}

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onEditAddress?.(addr)}
                    className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-on-surface-variant"
                  >
                    编辑
                  </button>
                  {addr.isDefault && (
                    <button
                      type="button"
                      onClick={() => handleCopy(addr)}
                      className="font-body text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-primary"
                    >
                      {copiedId === addr.id ? '已复制' : '复制'}
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </main>
      </div>

      <footer className="px-6 pt-4">
        <button
          type="button"
          onClick={onAddAddress}
          className="w-full inline-flex items-center justify-center gap-1 min-h-[48px] px-6 py-2 rounded-full bg-light-primary text-light-on-primary font-body text-[15px] leading-[20px] tracking-[0.2px] font-medium"
        >
          <Plus className="w-[18px] h-[18px]" aria-hidden="true" />
          <span>新增收货地址</span>
        </button>
      </footer>
    </div>
  );
};
