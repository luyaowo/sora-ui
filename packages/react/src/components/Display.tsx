import * as React from 'react';
import {
  AlertCircleIcon,
  ChevronRightIcon,
  CloseIcon,
  CheckIcon,
  UserCircleIcon,
  SearchIcon,
} from '@sora-ui/icons';

/* --------------------------------------------------------------------------
 * Divider
 * ------------------------------------------------------------------------ */
export interface DividerProps {
  label?: string;
  dashed?: boolean;
}

export const Divider: React.FC<DividerProps> = ({ label, dashed = false }) => (
  <div className={`sora-divider ${dashed ? 'sora-divider--dashed' : ''}`} role="separator">
    {label && <span className="sora-divider__label">{label}</span>}
  </div>
);

/* --------------------------------------------------------------------------
 * Tag
 * ------------------------------------------------------------------------ */
export interface TagProps {
  tone?: 'brand' | 'success' | 'warning' | 'danger' | 'neutral';
  variant?: 'soft' | 'solid' | 'outline';
  closable?: boolean;
  onClose?: () => void;
  children: React.ReactNode;
}

export const Tag: React.FC<TagProps> = ({
  tone = 'brand',
  variant = 'soft',
  closable = false,
  onClose,
  children,
}) => (
  <span className={`sora-tag sora-tag--${tone} sora-tag--${variant}`}>
    <span>{children}</span>
    {closable && (
      <button type="button" className="sora-tag__close" aria-label="移除" onClick={onClose}>
        <CloseIcon size={12} />
      </button>
    )}
  </span>
);

/* --------------------------------------------------------------------------
 * Avatar
 * ------------------------------------------------------------------------ */
export interface AvatarProps {
  name?: string;
  src?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'rounded';
  color?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  name,
  src,
  size = 'md',
  shape = 'circle',
  color,
}) => {
  const initial = name ? name.trim().slice(0, 1).toUpperCase() : '';
  const iconSize = size === 'xs' ? 14 : size === 'sm' ? 18 : size === 'lg' ? 28 : size === 'xl' ? 34 : 22;
  return (
    <span
      className={`sora-avatar sora-avatar--${size} sora-avatar--${shape}`}
      style={color ? { background: color, color: '#ffffff' } : undefined}
    >
      {src ? (
        <img src={src} alt={name ?? 'avatar'} />
      ) : initial ? (
        <span>{initial}</span>
      ) : (
        <UserCircleIcon size={iconSize} />
      )}
    </span>
  );
};

/* --------------------------------------------------------------------------
 * NoticeBar
 * ------------------------------------------------------------------------ */
export interface NoticeBarProps {
  tone?: 'brand' | 'warning' | 'danger' | 'success';
  showIcon?: boolean;
  align?: 'left' | 'center';
  arrow?: boolean;
  wrap?: boolean;
  action?: React.ReactNode;
  closable?: boolean;
  onClose?: () => void;
  children: React.ReactNode;
}

export const NoticeBar: React.FC<NoticeBarProps> = ({
  tone = 'warning',
  showIcon = true,
  align = 'left',
  arrow = false,
  wrap = false,
  action,
  closable = false,
  onClose,
  children,
}) => (
  <div
    className={`sora-notice sora-notice--${tone} ${align === 'center' ? 'is-center' : ''} ${wrap ? 'is-wrap' : ''}`.trim()}
    role="status"
  >
    {showIcon && <AlertCircleIcon size={16} />}
    <span className="sora-notice__text">{children}</span>
    {action}
    {arrow && <ChevronRightIcon size={15} />}
    {closable && (
      <button type="button" className="sora-notice__close" aria-label="关闭通知" onClick={onClose}>
        <CloseIcon size={14} />
      </button>
    )}
  </div>
);

/* --------------------------------------------------------------------------
 * Steps
 * ------------------------------------------------------------------------ */
export interface StepItem {
  title: string;
  description?: string;
}

export interface StepsProps {
  items: StepItem[];
  current: number;
  direction?: 'horizontal' | 'vertical';
  status?: 'process' | 'error';
}

export const Steps: React.FC<StepsProps> = ({
  items,
  current,
  direction = 'horizontal',
  status = 'process',
}) => (
  <div className={`sora-steps sora-steps--${direction}`}>
    {items.map((item, idx) => {
      const isCurrent = idx === current;
      const state =
        idx < current ? 'done' : isCurrent ? (status === 'error' ? 'error' : 'active') : 'wait';
      return (
        <div key={item.title} className={`sora-step sora-step--${state}`}>
          <div className="sora-step__head">
            <span className="sora-step__dot">
              {state === 'done' ? (
                <CheckIcon size={12} color="#ffffff" />
              ) : state === 'error' ? (
                <CloseIcon size={11} color="#ffffff" />
              ) : (
                idx + 1
              )}
            </span>
            {idx < items.length - 1 && <span className="sora-step__line" />}
          </div>
          <div className="sora-step__body">
            <div className="sora-step__title">{item.title}</div>
            {item.description && <div className="sora-step__desc">{item.description}</div>}
          </div>
        </div>
      );
    })}
  </div>
);

/* --------------------------------------------------------------------------
 * Empty (13 generic vector empty-state illustrations)
 * ------------------------------------------------------------------------ */
export type EmptyVariant =
  | 'data'
  | 'search'
  | 'network'
  | 'content'
  | 'history'
  | 'user'
  | 'address'
  | 'logistics'
  | 'coupon'
  | 'gift'
  | 'income'
  | 'video'
  | 'diary'
  | 'review'
  | 'profile'
  | 'message'
  | 'form'
  | 'processing'
  | 'rocket'
  | 'bot';

export const EMPTY_DEFAULTS: Record<EmptyVariant, { title: string; description: string }> = {
  data: { title: '暂无数据', description: '当前列表还没有可展示的数据' },
  search: { title: '暂无搜索结果', description: '换个关键词试试看' },
  network: { title: '网络连接异常', description: '请检查网络设置后下拉刷新' },
  content: { title: '暂无内容', description: '这里空空如也，稍后再来看看' },
  history: { title: '暂无历史记录', description: '你还没有任何浏览或操作记录' },
  user: { title: '暂无用户', description: '当前分组下还没有成员' },
  address: { title: '暂无收货地址', description: '添加一个常用地址以便快捷下单' },
  logistics: { title: '暂无物流信息', description: '包裹揽收后将在此展示配送进度' },
  coupon: { title: '暂无可用优惠券', description: '关注活动即可领取更多福利' },
  gift: { title: '暂无礼品', description: '参与任务可解锁专属好礼' },
  income: { title: '暂无收入记录', description: '当前周期内还没有结算明细' },
  video: { title: '暂无视频', description: '还没有上传或收藏的视频内容' },
  diary: { title: '暂无日记', description: '点击下方按钮写下第一篇记录' },
  review: { title: '暂无待审核项', description: '所有申请均已处理完毕' },
  profile: { title: '暂无个人资料', description: '完善基础信息后可解锁完整功能' },
  message: { title: '暂无消息', description: '收到新的互动与通知时会显示在这里' },
  form: { title: '暂未填写表单', description: '完成当前问卷后可查看分析结果' },
  processing: { title: '正在处理中', description: '系统正在生成结果，请耐心等待' },
  rocket: { title: '功能即将上线', description: '新特性正在加速筹备中，敬请期待' },
  bot: { title: '暂无 AI 对话', description: '输入你的问题，开启智能助手对话' },
};

export interface EmptyProps {
  variant?: EmptyVariant;
  title?: string;
  description?: string;
  imageSrc?: string;
  action?: React.ReactNode;
}

export const Empty: React.FC<EmptyProps> = ({
  variant = 'data',
  title,
  description,
  imageSrc,
  action,
}) => {
  const fallback = EMPTY_DEFAULTS[variant];
  const src = imageSrc ?? `empty-states/${variant}.svg`;
  return (
    <div className="sora-empty">
      <div className="sora-empty__art" aria-hidden="true">
        <img src={src} alt={title ?? fallback.title} width={128} height={128} />
      </div>
      <div className="sora-empty__title">{title ?? fallback.title}</div>
      {(description ?? fallback.description) && (
        <div className="sora-empty__desc">{description ?? fallback.description}</div>
      )}
      {action && <div className="sora-empty__action">{action}</div>}
    </div>
  );
};

/* --------------------------------------------------------------------------
 * Result (11 status & result feedback SVG illustrations)
 * ------------------------------------------------------------------------ */
export type ResultIllustration =
  | 'result-success'
  | 'result-error'
  | 'result-packing'
  | 'result-repair'
  | 'result-refund'
  | 'result-warning'
  | 'dialog-success'
  | 'dialog-network'
  | 'dialog-sound'
  | 'dialog-timeout'
  | 'dialog-bell';

export const RESULT_DEFAULTS: Record<ResultIllustration, { title: string; description: string; size: number }> = {
  'result-success': { title: '提交成功', description: '审核中，请耐心等待处理结果', size: 112 },
  'result-error': { title: '审核未通过', description: '请核对资料信息后重新提交', size: 112 },
  'result-packing': { title: '正在打包备货中', description: '即将为您同步最新物流信息', size: 112 },
  'result-repair': { title: '正在处理与维护中', description: '完成后将第一时间通知您', size: 112 },
  'result-refund': { title: '款项已原路退回', description: '预计 1–3 个工作日内到账', size: 112 },
  'result-warning': { title: '当前流程已终止', description: '如有疑问请联系客服协助处理', size: 112 },
  'dialog-success': { title: '操作已完成', description: '所有改动均已安全保存', size: 64 },
  'dialog-network': { title: '无法连接网络', description: '请检查网络设置后重试', size: 64 },
  'dialog-sound': { title: '请调大设备音量', description: '建议打开声音以获得完整提示', size: 64 },
  'dialog-timeout': { title: '时间已截止', description: '已自动为您保存当前进度', size: 64 },
  'dialog-bell': { title: '有新的待办提醒', description: '请前往查看并完成提交', size: 64 },
};

export interface ResultProps {
  illustration?: ResultIllustration;
  title?: string;
  description?: string;
  action?: React.ReactNode;
}

export const Result: React.FC<ResultProps> = ({
  illustration = 'result-success',
  title,
  description,
  action,
}) => {
  const def = RESULT_DEFAULTS[illustration];
  return (
    <div className="sora-empty">
      <div
        className="sora-empty__art"
        style={{ width: def.size, height: def.size }}
        aria-hidden="true"
      >
        <img src={`illustrations/${illustration}.svg`} alt={title ?? def.title} width={def.size} height={def.size} />
      </div>
      <div className="sora-empty__title">{title ?? def.title}</div>
      {(description ?? def.description) && (
        <div className="sora-empty__desc">{description ?? def.description}</div>
      )}
      {action && <div className="sora-empty__action">{action}</div>}
    </div>
  );
};
