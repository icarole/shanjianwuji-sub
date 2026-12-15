import { useState } from 'react';
import { SearchPage } from './pages/SearchPage';
import { EmptyStatesPage } from './pages/EmptyStatesPage';
import { AddressListPage } from './pages/AddressListPage';
import { MaterialsPage } from './pages/MaterialsPage';
import { ApplyLeaderPage } from './pages/ApplyLeaderPage';
import { TeamCenterPage } from './pages/TeamCenterPage';
import { LiveCenterPage } from './pages/LiveCenterPage';

type PageKey = '17' | '18' | '19' | '20' | '21' | '22' | '23';

const PAGES: { key: PageKey; label: string }[] = [
  { key: '17', label: '17.搜索与发现' },
  { key: '18', label: '18.空状态规范' },
  { key: '19', label: '19.常用收货地址' },
  { key: '20', label: '20.画报素材' },
  { key: '21', label: '21.申请成为团长' },
  { key: '22', label: '22.团队中心' },
  { key: '23', label: '23.直播中心' },
];

export default function App() {
  const [activePage, setActivePage] = useState<PageKey>('17');

  return (
    <div className="min-h-screen bg-light-surface-container">
      {/* Lightweight Preview Switcher (Outside the 390px Page Components) */}
      <div className="bg-light-surface border-b border-light-outline-variant px-4 py-2 overflow-x-auto">
        <div className="max-w-4xl mx-auto flex items-center gap-1.5 w-max">
          {PAGES.map((page) => {
            const active = activePage === page.key;
            return (
              <button
                key={page.key}
                type="button"
                onClick={() => setActivePage(page.key)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {page.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Standalone 390px Mobile Page Preview */}
      {activePage === '17' && <SearchPage />}
      {activePage === '18' && (
        <EmptyStatesPage
          onGoToSearch={() => setActivePage('17')}
          onGoToBrowse={() => setActivePage('17')}
        />
      )}
      {activePage === '19' && <AddressListPage />}
      {activePage === '20' && <MaterialsPage />}
      {activePage === '21' && <ApplyLeaderPage />}
      {activePage === '22' && <TeamCenterPage />}
      {activePage === '23' && (
        <LiveCenterPage onGeneratePoster={() => setActivePage('20')} />
      )}
    </div>
  );
}
