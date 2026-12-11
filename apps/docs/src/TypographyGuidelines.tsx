import React, { useEffect, useState } from 'react';
import { typographyScale } from '@exora-ui/tokens';

const TOC = [
  { id: 'typo-scale', no: '01', label: '字体与字阶' },
  { id: 'typo-paragraph', no: '02', label: '阅读节奏' },
  { id: 'typo-cjk', no: '03', label: '中西文混排' },
];

const FULL_TYPE_RAMP = [
  { fs: 10, lh: 12 },
  { fs: 11, lh: 14 },
  { fs: 12, lh: 16 },
  { fs: 13, lh: 18 },
  { fs: 14, lh: 20 },
  { fs: 15, lh: 22 },
  { fs: 16, lh: 24 },
  { fs: 17, lh: 24 },
  { fs: 18, lh: 26 },
  { fs: 20, lh: 28 },
  { fs: 22, lh: 30 },
  { fs: 24, lh: 32 },
];

const CJK_RULES: { title: string; examples: { ok: boolean; text: string }[] }[] = [
  {
    title: '中文字符与英文字符之间加半角空格',
    examples: [
      { ok: true, text: 'Exora UI 基于 React 与 CSS Variables 构建。' },
      { ok: false, text: 'Exora UI基于React与CSS Variables构建。' },
    ],
  },
  {
    title: '中文字符与数字之间保持全站统一',
    examples: [
      { ok: true, text: '2026 年 3 月发布了 3 个核心包与 200 枚图标。' },
      { ok: true, text: '2026年3月发布了3个核心包与200枚图标。' },
    ],
  },
  {
    title: '数字与 % 及常见单位（℃ / px / TB）之间不加空格',
    examples: [
      { ok: true, text: '宇宙绝对零度为 -273.15℃，移动端主字号为 15px，增长 8%。' },
      { ok: false, text: '增长 8 %，容量 10 TB。' },
    ],
  },
  {
    title: '中文标点与西文字符之间不加空格',
    examples: [
      { ok: true, text: '刚启用了 Dark Mode，整体对比度更加舒适。' },
    ],
  },
  {
    title: '中文使用全角标点，完整英文引用内部使用半角标点',
    examples: [
      { ok: true, text: '你读过《Hackers & Painters: Big Ideas from the Computer Age》吗？' },
      {
        ok: false,
        text: '名言「It was the best of times，it was the worst of times」混用了全角逗号。',
      },
    ],
  },
];

export const TypographyGuidelines: React.FC<{ onCopy?: (text: string, label: string) => void }> = ({ onCopy }) => {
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
      <nav className="spec-toc" aria-label="字体与排版目录">
        <span className="spec-toc__label">Typography</span>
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
        {/* 01 字体与字阶 -------------------------------------------------- */}
        <section id="typo-scale" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">01</span>
            <h2>字体与字阶</h2>
            <p>
              优先调用各端原生系统字体（iOS：SF Pro / 苹方；Android：Roboto / 思源黑体）。移动端主字号 15px / 17px，B 端主字号 14px。
            </p>
          </header>

          <div className="spec-rule">
            <h3>基础字阶矩阵（10px – 24px）</h3>
            <p>西文默认行高约 1.2×，中文默认行高约 1.4×。交付时统一显式指定行高，消除跨端默认盒高偏差。</p>
          </div>
          <div className="spec-plate">
            <div className="typo-ramp-grid">
              <div className="typo-ramp-label">Font Size</div>
              {FULL_TYPE_RAMP.map((r) => (
                <div key={`fs-${r.fs}`} className="typo-ramp-cell is-head">{r.fs}</div>
              ))}
              <div className="typo-ramp-label">Line Height</div>
              {FULL_TYPE_RAMP.map((r) => (
                <div key={`lh-${r.fs}`} className="typo-ramp-cell">{r.lh}</div>
              ))}
            </div>
          </div>
          <p className="spec-formula">
            行高公式：<code>FS &lt; 17px → Font Size + N</code>，<code>FS ≥ 17px → Font Size + 8</code>
          </p>

          <div className="spec-rule">
            <h3>7 级语义字阶</h3>
          </div>
          <div className="spec-plate spec-plate--table">
            {typographyScale.map((t) => (
              <div key={t.name} className="spec-trow">
                <div className="spec-trow__meta">
                  <span className="spec-trow__value">{t.name}</span>
                  <span className="spec-trow__desc">{t.size} / {t.lineHeight}px</span>
                </div>
                <div style={{ fontSize: t.size, lineHeight: `${t.lineHeight}px`, fontWeight: 500 }}>
                  {t.usage}
                </div>
              </div>
            ))}
          </div>

          <div className="spec-rule">
            <h3>字重与文字色阶</h3>
            <p>正文与次要信息使用 Regular 400 / Medium 500，强调标题使用 Bold 700；文字颜色遵循 5 级明度阶梯，点击可复制色值。</p>
          </div>
          <div className="spec-plate">
            <div className="typo-weights">
              {[
                { name: 'Regular', w: 400 },
                { name: 'Medium', w: 500 },
                { name: 'Bold', w: 700 },
              ].map((item) => (
                <div key={item.w} className="typo-weight-item">
                  <span style={{ fontWeight: item.w, fontSize: 22 }}>{item.name}</span>
                  <span className="typo-mono">{item.w}</span>
                </div>
              ))}
            </div>
            <div className="typo-swatches">
              {[
                { name: 'Font1', hex: '#18191A' },
                { name: 'Font2', hex: '#313233' },
                { name: 'Font3', hex: '#626366' },
                { name: 'Font4', hex: '#939599' },
                { name: 'Font5', hex: '#C4C7CC' },
                { name: 'Brand', hex: '#3072F6' },
              ].map((c) => (
                <button
                  key={c.name}
                  type="button"
                  className="typo-swatch"
                  onClick={() => onCopy?.(c.hex, `${c.name} (${c.hex})`)}
                >
                  <span className="typo-swatch__chip" style={{ background: c.hex }} />
                  <span className="typo-swatch__name">{c.name}</span>
                  <span className="typo-mono">{c.hex}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 02 阅读节奏 ---------------------------------------------------- */}
        <section id="typo-paragraph" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">02</span>
            <h2>阅读节奏</h2>
            <p>长文排版控制好三个比例：中文行高 1.5–2×（英文 1.2–1.5×）、行长 24–40 字、单段 4–7 行。</p>
          </header>

          <div className="spec-compare">
            <div className="spec-plate">
              <span className="spec-verdict spec-verdict--do">中文 · 1.7× 行高</span>
              <p className="typo-prose" style={{ lineHeight: 1.7 }}>
                每当我寻不到一件事的答案时，我会翻开书页，走入另一个世界。于是大地超越自身，继续生长，仿佛将包容整个天空：大地上的最后一所房子就像天空中的第一颗星星。
              </p>
            </div>
            <div className="spec-plate">
              <span className="spec-verdict spec-verdict--do">英文 · 1.5× 行高</span>
              <p className="typo-prose" style={{ lineHeight: 1.5 }}>
                Whenever I can&apos;t find the answer to one thing, I open a page and enter another world. So the earth transcends itself and continues to grow, as if it would contain the whole sky.
              </p>
            </div>
          </div>

          <p className="spec-formula">
            段距规则：<code>视觉段落间距 = 字号 + 字间距</code>，<code>行长建议 24–40 字（最多 48 字）</code>
          </p>
        </section>

        {/* 03 中西文混排 -------------------------------------------------- */}
        <section id="typo-cjk" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">03</span>
            <h2>中西文混排</h2>
            <p>中英文、数字、单位与标点混排时的五条高频约定。</p>
          </header>

          <div className="spec-plate spec-plate--table">
            {CJK_RULES.map((rule, i) => (
              <div key={rule.title} className="typo-cjk-row">
                <div className="typo-cjk-head">
                  <span className="typo-mono">0{i + 1}</span>
                  <span>{rule.title}</span>
                </div>
                <div className="typo-cjk-list">
                  {rule.examples.map((ex, j) => (
                    <div key={j} className="typo-cjk-ex">
                      <span className={`typo-dot ${ex.ok ? 'is-ok' : 'is-no'}`} aria-label={ex.ok ? '推荐' : '避免'} />
                      <span>{ex.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
};
