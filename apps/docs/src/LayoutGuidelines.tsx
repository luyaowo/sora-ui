import React, { useEffect, useState } from 'react';
import { radiusScale } from '@exora-ui/tokens';

const TOC = [
  { id: 'layout-spacing', no: '01', label: '空间系统' },
  { id: 'layout-grid', no: '02', label: '栅格与矩阵' },
  { id: 'layout-box', no: '03', label: '尺寸与间距标注' },
  { id: 'layout-radius', no: '04', label: '容器圆角' },
];

const SPACE_STEPS = [4, 8, 12, 16, 24, 32, 40, 48];

const COLUMN_ROWS = [
  [3, 3, 3, 3],
  [4, 4, 4],
  [2, 2, 2, 2, 2, 2],
  [6, 6],
];

const MODULAR_HIGHLIGHTS = new Set([4, 9, 21]);

export const LayoutGuidelines: React.FC = () => {
  const [active, setActive] = useState(TOC[0].id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: '-80px 0px -60% 0px' }
    );
    TOC.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div className="spec-layout">
      <nav className="spec-toc" aria-label="网格与布局目录">
        <span className="spec-toc__label">Grid &amp; Layout</span>
        {TOC.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`spec-toc__item ${active === t.id ? 'is-active' : ''}`}
            onClick={() => document.getElementById(t.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          >
            <span className="spec-toc__no">{t.no}</span>
            {t.label}
          </button>
        ))}
      </nav>

      <article className="spec-doc">
        {/* 01 空间系统 ---------------------------------------------------- */}
        <section id="layout-spacing" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">01</span>
            <h2>空间系统</h2>
            <p>以 8px 栅格系统为基准，紧凑微调补充 4px 与 12px，统一页面边距、卡片内边距与元素间距。</p>
          </header>

          <div className="spec-plate">
            <div className="layout-space-scale">
              {SPACE_STEPS.map((px) => (
                <div key={px} className="layout-space-item">
                  <div className="layout-space-bar-wrap">
                    <span className="layout-space-bar" style={{ width: px, height: px }} />
                  </div>
                  <span className="typo-mono">{px}px</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 栅格与矩阵 -------------------------------------------------- */}
        <section id="layout-grid" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">02</span>
            <h2>栅格与矩阵</h2>
            <p>结合栏栅格（Column Grid）与矩阵网格（Modular Grid），在不同断点和屏幕尺寸下保持清晰秩序。</p>
          </header>

          <div className="spec-rule">
            <h3>12 列栏栅格</h3>
            <p>将内容组织成均匀分布的垂直列，灵活组合 2 / 3 / 4 / 6 等分模块。</p>
          </div>
          <div className="spec-plate">
            <div className="layout-col-demo">
              <div className="layout-col-backdrop" aria-hidden="true">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span key={i} />
                ))}
              </div>
              <div className="layout-col-rows">
                {COLUMN_ROWS.map((row, ri) => (
                  <div key={ri} className="layout-col-row">
                    {row.map((span, ci) => (
                      <div key={ci} className="layout-col-block" style={{ gridColumn: `span ${span}` }} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="spec-rule">
            <h3>矩阵网格</h3>
            <p>同时约束行与列，适合卡片画廊与严格对齐的展示页；数字排版中则以行高替代传统基线网格。</p>
          </div>
          <div className="spec-plate">
            <div className="layout-mod-grid">
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} className={`layout-mod-cell ${MODULAR_HIGHLIGHTS.has(i) ? 'is-accent' : ''}`} />
              ))}
            </div>
          </div>
        </section>

        {/* 03 尺寸与间距标注（纯 HTML/CSS 重绘，零位图） ------------------ */}
        <section id="layout-box" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">03</span>
            <h2>尺寸与间距标注</h2>
            <p>统一采用 border-box 盒模型，围绕 Padding（内边距）、Dimension（尺寸）与 Alignment（对齐）三要素定义组件空间。</p>
          </header>

          <div className="spec-rule">
            <h3>元素优先 vs 内容优先</h3>
            <p>固定尺寸组件（按钮、定高列表行）以 Size 为准；内容长度不可预测时，允许容器自适应撑开，以上下 Padding 为准。</p>
          </div>

          <div className="spec-compare">
            {/* 元素优先：固定 40px 高度 */}
            <div className="spec-plate">
              <span className="spec-verdict spec-verdict--do">元素优先 · 固定 40px</span>
              <div className="mini-table">
                <div className="mini-table__head">
                  <span>组件</span>
                  <span>说明</span>
                  <span>高度</span>
                </div>
                <div className="mini-table__row">
                  <span>Button</span>
                  <span>中等尺寸主按钮</span>
                  <span className="typo-mono">40px</span>
                </div>
                <div className="mini-table__row is-size-highlight">
                  <span>ListItem</span>
                  <span className="mini-ellipsis">超出单行宽度的长文案自动截断</span>
                  <span className="typo-mono">40px</span>
                </div>
              </div>
              <div className="mini-caption">定高 40px，超长文本截断</div>
            </div>

            {/* 内容优先：固定 10px 上下 Padding */}
            <div className="spec-plate">
              <span className="spec-verdict spec-verdict--do">内容优先 · 上下 Padding 10px</span>
              <div className="mini-table">
                <div className="mini-table__head">
                  <span>组件</span>
                  <span>说明</span>
                  <span>留白</span>
                </div>
                <div className="mini-table__row">
                  <span>Notice</span>
                  <span>单行提示文案</span>
                  <span className="typo-mono">10px</span>
                </div>
                <div className="mini-table__row is-pad-highlight">
                  <span>Card</span>
                  <span>多行动态文案自由换行，容器随内容高度自然撑开</span>
                  <span className="typo-mono">10px</span>
                </div>
              </div>
              <div className="mini-caption">上下 10px 内边距，高度由内容决定</div>
            </div>
          </div>

          <p className="spec-formula">
            交付标注原则：<code>固定模块标宽高（头像 / 按钮）</code>，<code>自适应区域标间距（4 / 8 / 12 / 16px）</code>
          </p>
        </section>

        {/* 04 容器圆角 ---------------------------------------------------- */}
        <section id="layout-radius" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">04</span>
            <h2>容器圆角</h2>
            <p>从 0px 到 16px 以及全圆角的 7 级容器阶梯，匹配不同层级的控件与卡片。</p>
          </header>

          <div className="spec-plate">
            <div className="typo-radius-grid">
              {radiusScale.map((r) => (
                <div key={r.name} className="typo-radius-item">
                  <div className="typo-radius-box" style={{ borderRadius: r.value }} />
                  <div className="typo-radius-meta">
                    <strong>{r.name}</strong>
                    <span className="typo-mono">{r.value}</span>
                  </div>
                  <div className="typo-radius-desc">{r.usage}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </article>
    </div>
  );
};
