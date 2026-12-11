import React, { useEffect, useState } from 'react';
import {
  Home2Icon,
  SettingsIcon,
  AlertIcon,
  AddIcon,
  ChevronRightIcon,
  CheckIcon,
} from '@exora-ui/icons';

/* --------------------------------------------------------------------------
 * Primitives (100% vector, unified 48px specimen scale)
 * ------------------------------------------------------------------------ */

type Specimen = { src: string; caption?: string };

const Icon48: React.FC<Specimen> = ({ src, caption }) => (
  <figure className="spec-specimen">
    <img src={`spec-icons/${src}.svg`} alt={caption ?? src} width={48} height={48} />
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
);

const Plate: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`spec-plate ${className}`.trim()}>{children}</div>
);

const Row: React.FC<{ items: Specimen[] }> = ({ items }) => (
  <Plate>
    <div className="spec-row">
      {items.map((it) => (
        <Icon48 key={it.src} {...it} />
      ))}
    </div>
  </Plate>
);

const Compare: React.FC<{ good: React.ReactNode; bad: React.ReactNode; goodLabel?: string; badLabel?: string }> = ({
  good,
  bad,
  goodLabel = '推荐',
  badLabel = '避免',
}) => (
  <div className="spec-compare">
    <Plate>
      <span className="spec-verdict spec-verdict--do">{goodLabel}</span>
      <div className="spec-row spec-row--center">{good}</div>
    </Plate>
    <Plate>
      <span className="spec-verdict spec-verdict--dont">{badLabel}</span>
      <div className="spec-row spec-row--center">{bad}</div>
    </Plate>
  </div>
);

const Rule: React.FC<{ title: string; body?: React.ReactNode }> = ({ title, body }) => (
  <div className="spec-rule">
    <h3>{title}</h3>
    {body && <p>{body}</p>}
  </div>
);

const Chapter: React.FC<{ id: string; no: string; title: string; lead: string; children: React.ReactNode }> = ({
  id,
  no,
  title,
  lead,
  children,
}) => (
  <section id={id} className="spec-chapter">
    <header className="spec-chapter__head">
      <span className="spec-chapter__no">{no}</span>
      <h2>{title}</h2>
      <p>{lead}</p>
    </header>
    {children}
  </section>
);

/* --------------------------------------------------------------------------
 * Interactive 48x48 Keyline Inspector
 * ------------------------------------------------------------------------ */

const INSPECT = [
  { label: 'Home', Icon: Home2Icon },
  { label: 'Settings', Icon: SettingsIcon },
  { label: 'Alert', Icon: AlertIcon },
  { label: 'Add', Icon: AddIcon },
];

const KeylineInspector: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [grid, setGrid] = useState(true);
  const [keylines, setKeylines] = useState(true);
  const Active = INSPECT[idx].Icon;

  return (
    <Plate className="spec-inspector">
      <div className="spec-inspector__canvas">
        {grid && (
          <svg viewBox="0 0 48 48" className="spec-inspector__layer">
            {Array.from({ length: 11 }, (_, i) => (i + 1) * 4).map((p) => (
              <g key={p} stroke="#C9D3E6" strokeWidth="0.15">
                <line x1={p} y1={0} x2={p} y2={48} />
                <line x1={0} y1={p} x2={48} y2={p} />
              </g>
            ))}
          </svg>
        )}
        {keylines && (
          <svg viewBox="0 0 48 48" fill="none" className="spec-inspector__layer">
            <g stroke="#3072F6" strokeWidth="0.24" opacity="0.7">
              <circle cx="24" cy="24" r="20" />
              <circle cx="24" cy="24" r="10" />
              <rect x="8" y="8" width="32" height="32" rx="2" />
              <rect x="6" y="10" width="36" height="28" rx="2" />
              <rect x="10" y="6" width="28" height="36" rx="2" />
              <line x1="4" y1="4" x2="44" y2="44" />
              <line x1="44" y1="4" x2="4" y2="44" />
            </g>
          </svg>
        )}
        <Active size={240} color="#18191A" />
      </div>

      <div className="spec-inspector__controls">
        <div className="spec-seg" role="tablist" aria-label="示例图标">
          {INSPECT.map((it, i) => (
            <button
              key={it.label}
              type="button"
              role="tab"
              aria-selected={i === idx}
              className={i === idx ? 'is-on' : ''}
              onClick={() => setIdx(i)}
            >
              {it.label}
            </button>
          ))}
        </div>
        <label className="spec-toggle">
          <input type="checkbox" checked={grid} onChange={(e) => setGrid(e.target.checked)} />
          <span>4px 网格</span>
        </label>
        <label className="spec-toggle">
          <input type="checkbox" checked={keylines} onChange={(e) => setKeylines(e.target.checked)} />
          <span>关键线</span>
        </label>
        <p className="spec-inspector__note">48 × 48 画板，安全区 4px，关键线由圆、正方形、横竖矩形与对角线构成。</p>
      </div>
    </Plate>
  );
};

/* --------------------------------------------------------------------------
 * Pure SVG Diagrams (replacing noisy bitmaps)
 * ------------------------------------------------------------------------ */

const StrokeAlignDiagram: React.FC = () => (
  <Plate>
    <div className="spec-svg-grid">
      {[
        { label: '内描边（闭合默认）', stroke: 'inset' },
        { label: '居中描边（含裁切/线段）', stroke: 'center' },
        { label: '外描边（极少使用）', stroke: 'outer' },
      ].map((item) => (
        <div key={item.label} className="spec-svg-cell">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <rect x="12" y="12" width="40" height="40" rx="6" stroke="#3072F6" strokeWidth="1" strokeDasharray="3 2" />
            {item.stroke === 'inset' && (
              <rect x="15" y="15" width="34" height="34" rx="4" stroke="#18191A" strokeWidth="6" />
            )}
            {item.stroke === 'center' && (
              <rect x="12" y="12" width="40" height="40" rx="6" stroke="#18191A" strokeWidth="6" />
            )}
            {item.stroke === 'outer' && (
              <rect x="9" y="9" width="46" height="46" rx="8" stroke="#18191A" strokeWidth="6" />
            )}
          </svg>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  </Plate>
);

const DotOpticalPlate: React.FC = () => (
  <Plate>
    <div className="spec-dot-demo">
      <div className="spec-dot-pair">
        <span className="spec-verdict-inline is-dont">避免 · 圆点 = 线宽 (3px)</span>
        <svg width="160" height="24" viewBox="0 0 160 24" fill="none">
          <circle cx="16" cy="12" r="3" fill="#18191A" />
          <rect x="34" y="9" width="110" height="6" fill="#18191A" />
        </svg>
      </div>
      <div className="spec-dot-pair">
        <span className="spec-verdict-inline is-do">推荐 · 圆点 &gt; 线宽 (4px+)</span>
        <svg width="160" height="24" viewBox="0 0 160 24" fill="none">
          <circle cx="16" cy="12" r="4.5" fill="#18191A" />
          <rect x="34" y="9" width="110" height="6" fill="#18191A" />
        </svg>
      </div>
    </div>
    <div className="spec-divider" />
    <div className="spec-row">
      {[
        { src: 'dot-1', caption: 'S · 4px' },
        { src: 'dot-2', caption: 'S · 4px' },
        { src: 'dot-3', caption: 'M · 6px' },
        { src: 'dot-4', caption: 'M · 6px' },
        { src: 'dot-5', caption: 'L · 8px' },
        { src: 'dot-6', caption: 'L · 8px' },
      ].map((it) => (
        <Icon48 key={it.src} {...it} />
      ))}
    </div>
  </Plate>
);

/* --------------------------------------------------------------------------
 * Page
 * ------------------------------------------------------------------------ */

const TOC = [
  { id: 'spec-basics', no: '01', label: '网格与气质' },
  { id: 'spec-stroke', no: '02', label: '描边与圆角' },
  { id: 'spec-caps', no: '03', label: '端点、节点与角度' },
  { id: 'spec-craft', no: '04', label: '光学细节与排版' },
];

export const IconGuidelines: React.FC = () => {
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
      <nav className="spec-toc" aria-label="设计思路目录">
        <span className="spec-toc__label">Icon Guidelines</span>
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
        {/* 01 网格与气质 -------------------------------------------------- */}
        <Chapter
          id="spec-basics"
          no="01"
          title="网格与气质"
          lead="所有图标在 48 × 48 网格内绘制（常用派生尺寸 16 / 24 / 32 / 48px），遵循简洁、一致、隐喻三条原则。"
        >
          <Rule title="图标气质" body="同一套图形仅改变转角与端点处理，气质便截然不同。Exora UI 选择棱角风格，兼顾专业感与亲和力。" />
          <Plate>
            <div className="spec-styles">
              {[
                { key: 'sharp', name: '直角图标', desc: '专业、冷淡' },
                { key: 'semi', name: '棱角图标', desc: '亲和且专业', pick: true },
                { key: 'round', name: '圆角图标', desc: '包容、情感化' },
              ].map((s) => (
                <div key={s.key} className={`spec-style ${s.pick ? 'is-pick' : ''}`}>
                  <div className="spec-style__grid">
                    {[1, 2, 3, 4].map((n) => (
                      <img key={n} src={`spec-icons/style-${s.key}-${n}.svg`} alt="" width={40} height={40} />
                    ))}
                  </div>
                  <div className="spec-style__name">
                    {s.name}
                    {s.pick && <span className="spec-pill">Exora UI</span>}
                  </div>
                  <div className="spec-style__desc">{s.desc}</div>
                </div>
              ))}
            </div>
          </Plate>

          <Rule title="48 × 48 关键线检视" body="借助圆形、正方形与横竖矩形关键线，让不同轮廓图标保持一致的视觉体量。" />
          <KeylineInspector />
        </Chapter>

        {/* 02 描边与圆角 -------------------------------------------------- */}
        <Chapter
          id="spec-stroke"
          no="02"
          title="描边与圆角"
          lead="描边是图标的骨架，圆角决定轮廓性格。48px 画板下以 3px 为基准（24px 时为 1.5px），按功能强度分级微调。"
        >
          <Plate className="spec-plate--table">
            {[
              { v: '3px', d: '标准系统图标（24px 时 1.5px）', items: ['stroke-3-1', 'stroke-3-2', 'stroke-3-3', 'stroke-3-4'] },
              { v: '4px', d: '导航栏、单复选、设置等强交互图标', items: ['stroke-4-1', 'stroke-4-2', 'stroke-4-3', 'stroke-4-4'] },
              { v: '3.6px', d: '表单、列表中的箭头类交互图标', items: ['stroke-36-1', 'stroke-36-2', 'stroke-36-3', 'stroke-36-4'] },
              { v: '微调', d: '结构复杂的图标可适当调整线宽', items: ['stroke-complex'] },
            ].map((r) => (
              <div key={r.v} className="spec-trow">
                <div className="spec-trow__meta">
                  <span className="spec-trow__value">{r.v}</span>
                  <span className="spec-trow__desc">{r.d}</span>
                </div>
                <div className="spec-row">
                  {r.items.map((s) => (
                    <Icon48 key={s} src={s} />
                  ))}
                </div>
              </div>
            ))}
          </Plate>

          <Rule title="圆角分级与拐角保护" body="按图形体量梯度设置圆角，但对表现图像特征的轮廓拐角点不强加圆角，避免削弱识别度。" />
          <Row items={[{ src: 'radius-1' }, { src: 'radius-2' }, { src: 'radius-3' }, { src: 'radius-4' }, { src: 'inflection-1' }, { src: 'inflection-2' }, { src: 'inflection-3' }, { src: 'inflection-4' }]} />

          <Rule title="隐喻优先于机械参数" body="纸张、箭头等尖锐意象保持无圆角；瓶子等大弧度物体按真实曲线处理，不强套 3px 圆角。" />
          <Compare
            good={
              <>
                <Icon48 src="paper-do" caption="尖锐无圆角" />
                <Icon48 src="bottle-do" caption="真实大曲线" />
              </>
            }
            bad={
              <>
                <Icon48 src="paper-dont" caption="强加圆角" />
                <Icon48 src="bottle-dont" caption="强套 3px" />
              </>
            }
          />
          <p className="spec-formula">
            居中描边或裁切图标：<code>圆角 = 标准圆角 − 描边宽度 / 2</code>
          </p>
        </Chapter>

        {/* 03 端点、节点与角度 -------------------------------------------- */}
        <Chapter
          id="spec-caps"
          no="03"
          title="端点、节点与角度"
          lead="橙色高亮处为端点处理细节，红色辅助线展示与网格及复合图形偏置轮廓的相切关系。"
        >
          <Rule title="不同风格端点与裁剪直角" body="直角和棱角图标端点为直角，圆角图标端点为圆角；图形裁切产生的断口统一做直角处理。" />
          <Row
            items={[
              { src: 'style-sharp-1', caption: '直角' },
              { src: 'style-semi-1', caption: '棱角' },
              { src: 'style-round-1', caption: '圆角' },
              { src: 'cap-cut-1', caption: '裁剪' },
              { src: 'cap-cut-2', caption: '裁剪' },
              { src: 'cap-cut-3', caption: '裁剪' },
              { src: 'cap-cut-4', caption: '裁剪' },
            ]}
          />

          <Rule title="端点与网格相切" body="箭头与折线类图标，端点斜面直接与像素网格边线相切对齐。" />
          <Row items={[{ src: 'cap-grid-1' }, { src: 'cap-grid-2' }, { src: 'cap-grid-3' }, { src: 'cap-grid-4' }]} />

          <Rule title="复合图形与路径偏置轮廓相切" body="叠加复合图标中，被遮挡路径的断口沿着前景图形的偏置轮廓自然切齐。" />
          <Row items={[{ src: 'cap-offset-1' }, { src: 'cap-offset-2' }, { src: 'cap-offset-3' }, { src: 'cap-offset-4' }]} />

          <Rule title="节点与角度" body="内部线段转折点随风格匹配直角或圆角；斜线统一以 15° 为增量（最常用 45°）。" />
          <Row
            items={[
              { src: 'join-1', caption: '直角节点' },
              { src: 'join-2', caption: '棱角节点' },
              { src: 'join-3', caption: '圆角节点' },
              { src: 'angle-1', caption: '15° 增量' },
              { src: 'angle-2', caption: '45° 常用' },
              { src: 'angle-3', caption: '角度对齐' },
            ]}
          />
        </Chapter>

        {/* 04 光学细节与排版 ---------------------------------------------- */}
        <Chapter
          id="spec-craft"
          no="04"
          title="光学细节与排版"
          lead="处理好描边对齐、圆点光学补偿、最小间距（≥3px，紧凑场景 2px）与轮廓化布尔合并，才能保证跨端清晰稳定。"
        >
          <Rule title="内描边 vs 居中描边" body="闭合形状优先内描边贴合像素边界；包含开放线段或裁切图形时统一改用居中描边。" />
          <StrokeAlignDiagram />

          <Rule title="圆点光学补偿" body="视觉上圆形比同宽线段显细，圆点直径须大于 3px 描边，分 S 4px / M 6px / L 8px 三档。" />
          <DotOpticalPlate />

          <Rule title="交付工艺：轮廓化与路径合并" body="所有描边与线段交付前必须轮廓化，再执行布尔运算与路径合并，确保 SVG 缩放渲染稳定。" />
          <Row
            items={[
              { src: 'build-shape', caption: '图形' },
              { src: 'build-line', caption: '线段' },
              { src: 'build-bool', caption: '布尔运算' },
              { src: 'build-cut', caption: '裁切' },
            ]}
          />

          <Rule title="图文排版比例" body="图标尺寸与字号严格匹配；当机械规则破坏隐喻时，以人眼视觉平衡为准主动跳出规则。" />
          <Plate className="spec-plate--table">
            <div className="spec-trow">
              <div className="spec-trow__meta">
                <span className="spec-trow__value">14 / 20</span>
                <span className="spec-trow__desc">正文、列表辅助项</span>
              </div>
              <div className="spec-type-sample" style={{ fontSize: 14, lineHeight: '20px' }}>
                <CheckIcon size={20} />
                设计规范已同步到代码仓库
              </div>
            </div>
            <div className="spec-trow">
              <div className="spec-trow__meta">
                <span className="spec-trow__value">17 / 24</span>
                <span className="spec-trow__desc">导航栏、模块标题</span>
              </div>
              <div className="spec-type-sample" style={{ fontSize: 17, lineHeight: '24px', fontWeight: 500 }}>
                <Home2Icon size={24} />
                个人中心
                <ChevronRightIcon size={20} style={{ marginLeft: 'auto', color: 'var(--exo-text-tertiary)' }} />
              </div>
            </div>
          </Plate>
        </Chapter>
      </article>
    </div>
  );
};
