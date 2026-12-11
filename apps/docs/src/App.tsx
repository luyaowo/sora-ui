import React, { useMemo, useState, useEffect } from 'react';
import {
  iconMeta,
  iconMap,
} from '@exora-ui/icons';
import {
  Badge,
  Chip,
  Tabs,
  SearchBar,
} from '@exora-ui/react';
import { IconGuidelines } from './IconGuidelines';
import { TypographyGuidelines } from './TypographyGuidelines';
import { LayoutGuidelines } from './LayoutGuidelines';
import { ColorGuidelines } from './ColorGuidelines';
import { ComponentsGallery } from './ComponentsGallery';

type SectionKey = 'components' | 'icons' | 'color' | 'foundations';

const GITHUB_URL = 'https://github.com/luyaowo/exora-ui';

const CAT_LABELS: Record<string, string> = {
  all: '全部',
  system: '系统',
  document: '文档',
  navigation: '导航',
  finance: '金融',
  business: '商务',
  others: '通用',
  media: '媒体',
  user: '用户',
  device: '设备',
  chat: '沟通',
  nature: '自然',
  action: '操作',
  toggle: '开关',
  building: '场所',
  content: '内容',
};

const SunSvg = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

const MoonSvg = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const GitHubSvg = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export const App: React.FC = () => {
  const initialHash = typeof window !== 'undefined' ? window.location.hash.replace('#', '').split('/') : [];
  const [section, setSection] = useState<SectionKey>(
    (['components', 'icons', 'color', 'foundations'] as const).includes(initialHash[0] as SectionKey)
      ? (initialHash[0] as SectionKey)
      : 'components'
  );
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [toast, setToast] = useState<string | null>(null);

  const [iconSubTab, setIconSubTab] = useState<'explorer' | 'guidelines'>(
    initialHash[1] === 'guidelines' ? 'guidelines' : 'explorer'
  );
  const [foundSubTab, setFoundSubTab] = useState<'typography' | 'layout'>(
    initialHash[0] === 'foundations' && initialHash[1] === 'layout' ? 'layout' : 'typography'
  );

  useEffect(() => {
    const next =
      section === 'icons'
        ? `#icons/${iconSubTab}`
        : section === 'foundations'
          ? `#foundations/${foundSubTab}`
          : `#${section}`;
    if (window.location.hash !== next) window.history.replaceState(null, '', next);
  }, [section, iconSubTab, foundSubTab]);

  const [iconQuery, setIconQuery] = useState('');
  const [iconCat, setIconCat] = useState('all');
  const [iconSize, setIconSize] = useState(28);
  const [iconColor, setIconColor] = useState('currentColor');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 1800);
  };

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`已复制 ${label}`);
    } catch {
      showToast(label);
    }
  };

  const categories = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of iconMeta) {
      map.set(item.category, (map.get(item.category) ?? 0) + 1);
    }
    return [['all', iconMeta.length] as const, ...Array.from(map.entries()).sort((a, b) => b[1] - a[1])];
  }, []);

  const filteredIcons = useMemo(() => {
    const q = iconQuery.trim().toLowerCase();
    return iconMeta.filter((it) => {
      if (iconCat !== 'all' && it.category !== iconCat) return false;
      if (!q) return true;
      return (
        it.name.toLowerCase().includes(q) ||
        it.componentName.toLowerCase().includes(q) ||
        it.category.toLowerCase().includes(q)
      );
    });
  }, [iconQuery, iconCat]);

  return (
    <div className="docs-shell">
      <header className="docs-header">
        <div className="docs-header__inner">
          <div className="docs-brand">
            <img className="docs-brand__mark" src="logo.svg" width="30" height="30" alt="" />
            <span>Exora UI</span>
            <Badge tone="brand">v0.1</Badge>
          </div>

          <nav className="docs-nav" aria-label="主导航">
            {(
              [
                ['components', 'Components'],
                ['icons', `Icons (${iconMeta.length})`],
                ['color', 'Color'],
                ['foundations', 'Foundations'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`docs-nav__btn ${section === key ? 'docs-nav__btn--active' : ''}`}
                onClick={() => setSection(key)}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="docs-header__actions">
            <button
              type="button"
              className="docs-icon-btn"
              aria-label={theme === 'light' ? '切换到暗黑模式' : '切换到浅色模式'}
              title={theme === 'light' ? '暗黑模式' : '浅色模式'}
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              {theme === 'light' ? <MoonSvg /> : <SunSvg />}
            </button>
            <a
              className="docs-icon-btn"
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub 仓库"
              title="GitHub"
            >
              <GitHubSvg />
            </a>
          </div>
        </div>
      </header>

      <main className="docs-main">
        {section === 'components' && (
          <>
            <div className="docs-hero">
              <div className="docs-hero__eyebrow">MOBILE DESIGN SYSTEM · 35 COMPONENTS · REACT + CSS TOKENS</div>
              <h1>Mobile-First Components</h1>
              <p>
                按基础、导航、输入、展示、反馈与空状态 6 大分类组织的移动端 React 组件库，右侧提供 375px 实时交互模拟器与明暗双主题预览。
              </p>
            </div>
            <ComponentsGallery onCopy={copyText} />
          </>
        )}

        {section === 'icons' && (
          <>
            <div className="docs-hero docs-hero--split">
              <div>
                <div className="docs-hero__eyebrow">VECTOR ICONOGRAPHY · 48×48 GRID · CURRENTCOLOR</div>
                <h1>Exora UI Icons ({iconMeta.length})</h1>
                <p>
                  从 Sketch 48×48 规范画板无损导出并归一为 <code>currentColor</code>，点击任意图标即可复制 React 组件代码。
                </p>
              </div>
              <div style={{ width: 280 }}>
                <Tabs
                  value={iconSubTab}
                  onChange={(v) => setIconSubTab(v as 'explorer' | 'guidelines')}
                  options={[
                    { value: 'explorer', label: `图标检索 (${iconMeta.length})` },
                    { value: 'guidelines', label: '设计思路与规范' },
                  ]}
                />
              </div>
            </div>

            {iconSubTab === 'guidelines' ? (
              <IconGuidelines />
            ) : (
              <>
                <div className="icon-toolbar">
                  <div style={{ flex: '1 1 240px' }}>
                    <SearchBar
                      value={iconQuery}
                      onChange={setIconQuery}
                      placeholder={`搜索 ${iconMeta.length} 枚图标（如 add, home, heart, wifi）`}
                    />
                  </div>

                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                    <span className="typo-mono">{iconSize}px</span>
                    <input
                      type="range"
                      min={16}
                      max={44}
                      value={iconSize}
                      onChange={(e) => setIconSize(Number(e.target.value))}
                    />
                  </label>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {[
                      ['currentColor', 'var(--exo-text-primary)'],
                      ['#3072F6', '#3072F6'],
                      ['#1FCCAA', '#1FCCAA'],
                      ['#FF4E3A', '#FF4E3A'],
                      ['#FF8201', '#FF8201'],
                    ].map(([val, swatch]) => (
                      <button
                        key={val}
                        type="button"
                        aria-label={val}
                        onClick={() => setIconColor(val)}
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: '50%',
                          border: iconColor === val ? '2px solid var(--exo-color-primary)' : '1px solid var(--exo-border-default)',
                          background: swatch,
                          cursor: 'pointer',
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="icon-cats">
                  {categories.map(([cat, count]) => (
                    <Chip key={cat} selected={iconCat === cat} onClick={() => setIconCat(cat)}>
                      {CAT_LABELS[cat] ?? cat} ({count})
                    </Chip>
                  ))}
                </div>

                {filteredIcons.length === 0 ? (
                  <div className="icon-empty">
                    未找到匹配「{iconQuery}」的图标，试试切换分类或换个英文关键词。
                  </div>
                ) : (
                  <div className="icon-grid">
                    {filteredIcons.map((item) => {
                      const Comp = iconMap[item.name];
                      return (
                        <button
                          key={item.name}
                          type="button"
                          className="icon-tile"
                          title={`点击复制 <${item.componentName} />`}
                          onClick={() => copyText(`<${item.componentName} size={${iconSize}} />`, `<${item.componentName} />`)}
                        >
                          {Comp && <Comp size={iconSize} color={iconColor} />}
                          <span className="icon-tile__name">{item.name}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </>
        )}

        {section === 'color' && (
          <>
            <div className="docs-hero">
              <div className="docs-hero__eyebrow">FOUNDATIONS · 60 TOKENS · LIGHT & DARK</div>
              <h1>Color System</h1>
              <p>
                基于主色 <code>#3072F6 (H=220)</code> 的色环关系推导、感官明度校准、9 阶功能色板与明暗语义映射。点击任意色块复制 Hex。
              </p>
            </div>
            <ColorGuidelines onCopy={copyText} />
          </>
        )}

        {section === 'foundations' && (
          <>
            <div className="docs-hero docs-hero--split">
              <div>
                <div className="docs-hero__eyebrow">FOUNDATIONS · TYPOGRAPHY, SPACING & RADIUS</div>
                <h1>{foundSubTab === 'typography' ? 'Typography' : 'Grid, Spacing & Radius'}</h1>
                <p>
                  {foundSubTab === 'typography'
                    ? '字体五要素、长文段落节奏与中西文混排约定。'
                    : '8px 空间系统、栏栅格与矩阵网格、Box 模型标注规范与 7 级容器圆角。'}
                </p>
              </div>
              <div style={{ width: 280 }}>
                <Tabs
                  value={foundSubTab}
                  onChange={(v) => setFoundSubTab(v as 'typography' | 'layout')}
                  options={[
                    { value: 'typography', label: '字体与排版' },
                    { value: 'layout', label: '网格与布局' },
                  ]}
                />
              </div>
            </div>
            {foundSubTab === 'typography' ? (
              <TypographyGuidelines onCopy={copyText} />
            ) : (
              <LayoutGuidelines />
            )}
          </>
        )}
      </main>

      <footer className="docs-footer">
        <div className="docs-footer__inner">
          <div className="docs-footer__pkgs">
            <code>@exora-ui/tokens</code>
            <span>·</span>
            <code>@exora-ui/icons</code>
            <span>·</span>
            <code>@exora-ui/react</code>
          </div>
          <div className="docs-footer__meta">
            <span>Exora UI © 2026 Luyao Fan</span>
            <span>·</span>
            <span>MIT License</span>
            <span>·</span>
            <a href="https://luyao.studio" target="_blank" rel="noreferrer">luyao.studio</a>
            <span>·</span>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </footer>

      {toast && <div className="toast-banner">{toast}</div>}
    </div>
  );
};
