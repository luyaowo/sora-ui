import React, { useEffect, useState } from 'react';
import { colorPalettes, neutralColors } from '@sora-ui/tokens';

const TOC = [
  { id: 'color-hue', no: '01', label: '色环推演' },
  { id: 'color-lightness', no: '02', label: '感官明度校准' },
  { id: 'color-ramps', no: '03', label: '9 阶功能色板' },
  { id: 'color-neutrals', no: '04', label: '中性色与语义' },
];

const HUE_RELATIONS = [
  { name: '同类色', angle: '±15°', note: '同色相微调，用于品牌渐变与柔和过渡', colors: ['#3072F6', '#3041F6', '#30A3F6'] },
  { name: '类似色', angle: '±30°', note: '柔和延展，用于图表与多维标签辅助', colors: ['#3072F6', '#5830F6', '#30D4F6'] },
  { name: '邻近色', angle: '±60°', note: '导出成功态 Mint Green (#1FCCAA)', colors: ['#3072F6', '#A030F6', '#1FCCAA'] },
  { name: '对比色', angle: '±120°', note: '导出危险态 Coral Red (#FF4E3A)', colors: ['#3072F6', '#FF4E3A', '#6AE630'] },
  { name: '互补色', angle: '±180°', note: '导出提醒态 Orange (#FF8201) 与 Yellow (#F6B430)', colors: ['#3072F6', '#F6B430', '#FF8201'] },
];

const SEMANTIC_PAIRS = [
  { token: '--sora-color-primary', role: '品牌主色 / 激活态', light: '#3072F6', dark: '#588CF5' },
  { token: '--sora-color-success', role: '成功 / 正向反馈', light: '#1FCCAA', dark: '#45D6BA' },
  { token: '--sora-color-warning', role: '提醒 / 警示横幅', light: '#FF8201', dark: '#FF9B33' },
  { token: '--sora-color-danger', role: '危险 / 报错校验', light: '#FF4E3A', dark: '#FF7363' },
  { token: '--sora-surface-page', role: '移动端页面底色', light: '#F5F5F5', dark: '#111214' },
  { token: '--sora-surface-card', role: '卡片与浮层表面', light: '#FFFFFF', dark: '#1B1D21' },
];

export const ColorGuidelines: React.FC<{ onCopy: (text: string, label: string) => void }> = ({ onCopy }) => {
  const [active, setActive] = useState(TOC[0].id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: '-18% 0px -70% 0px' }
    );
    for (const t of TOC) {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="spec-layout">
      <aside className="spec-toc" aria-label="色彩规范目录">
        <div className="spec-toc__label">目录</div>
        {TOC.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`spec-toc__item ${active === t.id ? 'is-active' : ''}`}
            onClick={() => jump(t.id)}
          >
            <span className="spec-toc__no">{t.no}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </aside>

      <div className="spec-article">
        {/* 01 色环推演 */}
        <section id="color-hue" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">01</span>
            <h2>色环关键色推演</h2>
            <p>
              以品牌蓝 <code>#3072F6 (H=220)</code> 为原点，沿色相环按几何角度提取功能色候选，确保整套系统的成功、警示与危险色具备统一秩序。
            </p>
          </header>

          <div className="spec-plate spec-plate--table">
            {HUE_RELATIONS.map((rel) => (
              <div key={rel.name} className="color-hue-row">
                <div className="color-hue-meta">
                  <span className="color-hue-name">{rel.name}</span>
                  <span className="typo-mono">{rel.angle}</span>
                </div>
                <div className="color-hue-dots">
                  {rel.colors.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      className="color-hue-dot"
                      style={{ background: hex }}
                      title={`点击复制 ${hex}`}
                      onClick={() => onCopy(hex, hex)}
                    />
                  ))}
                </div>
                <div className="color-hue-note">{rel.note}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 02 感官明度校准 */}
        <section id="color-lightness" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">02</span>
            <h2>感官明度校准</h2>
            <p>
              纯数学色相推导出的颜色在人眼亮度上并不均衡。将初选色去饱和度观察灰阶后，修正绿色过亮（71 → 58）与红色偏暗（48 → 51），使 5 组功能色并列时视觉权重一致。
            </p>
          </header>

          <div className="spec-plate">
            <div className="color-cal-grid">
              {colorPalettes.map((pal) => {
                const base = pal.steps.find((s) => s.isBase)!;
                const changed = pal.perceptualLBefore !== pal.perceptualLAfter;
                return (
                  <button
                    key={pal.id}
                    type="button"
                    className="color-cal-item"
                    onClick={() => onCopy(base.hex, `${pal.label} (${base.hex})`)}
                  >
                    <span className="color-cal-swatch" style={{ background: base.hex }}>
                      L{pal.perceptualLAfter}
                    </span>
                    <span className="color-cal-name">{pal.label}</span>
                    <span className={`typo-mono ${changed ? 'is-shifted' : ''}`}>
                      {changed ? `${pal.perceptualLBefore} → ${pal.perceptualLAfter}` : `L${pal.perceptualLAfter} 基准`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 03 9 阶功能色板 */}
        <section id="color-ramps" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">03</span>
            <h2>9 阶功能色板</h2>
            <p>
              Step 6 为各色系 Normal 基准色；Step 1–5 面向浅底填充、悬浮与标签背景；Step 7–9 面向按压态与深色文字强调。点击任意色阶即可复制 Hex。
            </p>
          </header>

          <div className="color-ramps-grid">
            {colorPalettes.map((pal) => (
              <div key={pal.id} className="color-ramp-strip">
                <div className="color-ramp-head">
                  <span className="color-ramp-title">{pal.label}</span>
                  <span className="color-ramp-role">{pal.role}</span>
                </div>
                <div className="color-ramp-steps">
                  {pal.steps.map((s) => {
                    const darkText = s.step <= 4 || (pal.id === 'yellow' && s.step <= 5);
                    return (
                      <button
                        key={s.name}
                        type="button"
                        className={`color-step-btn ${s.isBase ? 'is-base' : ''}`}
                        style={{
                          background: s.hex,
                          color: darkText ? '#18191A' : '#FFFFFF',
                        }}
                        title={`点击复制 ${s.token}: ${s.hex}`}
                        onClick={() => onCopy(s.hex, `${s.name} (${s.hex})`)}
                      >
                        <span>{s.step}{s.isBase ? ' · Base' : ''}</span>
                        <span>{s.hex}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 04 中性色与语义映射 */}
        <section id="color-neutrals" className="spec-chapter">
          <header className="spec-chapter__head">
            <span className="spec-chapter__no">04</span>
            <h2>中性色与明暗语义映射</h2>
            <p>
              文字与边框严格区分 5 级灰阶（Font1–Font5），并通过语义 CSS Variables 在浅色与暗黑模式之间平滑切换。
            </p>
          </header>

          <div className="spec-rule">
            <h3>中性色与文字阶梯</h3>
            <div className="spec-plate spec-plate--table">
              {neutralColors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  className="color-neutral-row"
                  onClick={() => onCopy(c.hex, `${c.name} (${c.hex})`)}
                >
                  <span className="color-neutral-chip" style={{ background: c.hex }} />
                  <span className="color-neutral-name">{c.name}</span>
                  <span className="typo-mono">{c.hex}</span>
                  <span className="color-neutral-usage">{c.usage}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="spec-rule">
            <h3>Light / Dark 语义映射</h3>
            <div className="spec-plate spec-plate--table">
              {SEMANTIC_PAIRS.map((row) => (
                <div key={row.token} className="color-sem-row">
                  <span className="typo-mono color-sem-token">{row.token}</span>
                  <span className="color-sem-role">{row.role}</span>
                  <span className="color-sem-pair">
                    <span className="color-sem-pill">
                      <i style={{ background: row.light }} />
                      {row.light}
                    </span>
                    <span className="color-sem-pill">
                      <i style={{ background: row.dark }} />
                      {row.dark}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
