import React, { useState } from 'react';
import {
  AddIcon,
  AlertIcon,
  CheckIcon,
  ChevronLeftIcon,
  HeartFillIcon,
  HeartIcon,
  Home2Icon,
  HomeIcon,
  More2Icon,
  MoreIcon,
  QuestionCircleIcon,
  SearchIcon,
  SettingsIcon,
  ShareIcon,
  Star2Icon,
  UserCircleIcon,
  UserIcon,
  VipIcon,
} from '@sora-ui/icons';
import {
  ActionSheet,
  Avatar,
  Badge,
  Button,
  Card,
  Cascader,
  CascaderMenu,
  Checkbox,
  Chip,
  DatePicker,
  Dialog,
  Divider,
  DropdownMenu,
  Empty,
  EMPTY_DEFAULTS,
  type EmptyVariant,
  Input,
  List,
  ListItem,
  NavBar,
  NoticeBar,
  Overlay,
  Picker,
  Popover,
  RadioGroup,
  Rate,
  Result,
  RESULT_DEFAULTS,
  type ResultIllustration,
  SearchBar,
  ShareSheet,
  Slider,
  Stepper,
  Steps,
  Switch,
  TabBar,
  Tabs,
  Tag,
  Textarea,
  Toast,
  Upload,
} from '@sora-ui/react';

type CompId =
  | 'button'
  | 'chips'
  | 'divider'
  | 'overlay'
  | 'navbar'
  | 'tabbar'
  | 'tabs'
  | 'dropdown'
  | 'cascader'
  | 'search'
  | 'picker'
  | 'datepicker'
  | 'radio'
  | 'checkbox'
  | 'switch'
  | 'input'
  | 'textarea'
  | 'slider'
  | 'stepper'
  | 'rate'
  | 'upload'
  | 'list'
  | 'avatar'
  | 'badge'
  | 'card'
  | 'notice'
  | 'tag'
  | 'steps'
  | 'dialog'
  | 'sheet'
  | 'share'
  | 'toast'
  | 'popover'
  | 'result'
  | 'empty';

interface PropRow {
  name: string;
  desc: string;
  type: string;
  def?: string;
}

interface CompDoc {
  id: CompId;
  group: string;
  title: string;
  subtitle: string;
  desc: string;
  code: string;
  props: PropRow[];
}

const GROUPS = [
  { key: '基础组件', items: ['button', 'chips', 'divider', 'overlay'] as CompId[] },
  { key: '导航组件', items: ['navbar', 'tabbar', 'tabs', 'dropdown', 'cascader'] as CompId[] },
  {
    key: '数据输入',
    items: [
      'search',
      'picker',
      'datepicker',
      'radio',
      'checkbox',
      'switch',
      'input',
      'textarea',
      'slider',
      'stepper',
      'rate',
      'upload',
    ] as CompId[],
  },
  { key: '信息展示', items: ['list', 'avatar', 'badge', 'card', 'notice', 'tag', 'steps'] as CompId[] },
  { key: '信息反馈', items: ['dialog', 'sheet', 'share', 'toast', 'popover', 'result'] as CompId[] },
  { key: '空状态', items: ['empty'] as CompId[] },
];

const DOCS: Record<CompId, CompDoc> = {
  button: {
    id: 'button',
    group: '基础组件',
    title: 'Button 按钮',
    subtitle: 'Mobile Touch Targets',
    desc: '按移动端触控热区校准三种高度（Large 48px / Medium 40px / Small 32px），内置按压缩放与 Loading 旋转态。',
    code: `import { Button } from '@sora-ui/react';
import { AddIcon } from '@sora-ui/icons';

<Button variant="primary" size="lg" block icon={<AddIcon size={18} />}>
  确认提交
</Button>`,
    props: [
      { name: 'variant', desc: '按钮视觉类型', type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'", def: "'primary'" },
      { name: 'size', desc: '触控高度尺寸', type: "'sm' | 'md' | 'lg'", def: "'md'" },
      { name: 'pill', desc: '全圆角胶囊形态', type: 'boolean', def: 'false' },
      { name: 'block', desc: '通栏撑满父容器', type: 'boolean', def: 'false' },
      { name: 'loading', desc: '加载中并禁用点击', type: 'boolean', def: 'false' },
    ],
  },
  chips: {
    id: 'chips',
    group: '基础组件',
    title: 'Chips 胶囊按钮',
    subtitle: 'Filter & Multi-Select',
    desc: '用于移动端轻量筛选、标签切换与多选条件组合，选中态高亮品牌蓝边框与浅底。',
    code: `<Chip selected={on} icon={<CheckIcon size={14} />} onClick={toggle}>
  Design Tokens
</Chip>`,
    props: [
      { name: 'selected', desc: '是否处于选中态', type: 'boolean', def: 'false' },
      { name: 'icon', desc: '前置图标', type: 'ReactNode', def: '-' },
    ],
  },
  divider: {
    id: 'divider',
    group: '基础组件',
    title: 'Divider 分割线',
    subtitle: 'Section Separator',
    desc: '用于区分相邻内容区块或列表底部提示，支持实线、虚线与居中文字。',
    code: `<Divider label="已经到底了" />
<Divider dashed label="更多设置" />`,
    props: [
      { name: 'label', desc: '居中说明文案', type: 'string', def: '-' },
      { name: 'dashed', desc: '虚线样式', type: 'boolean', def: 'false' },
    ],
  },
  overlay: {
    id: 'overlay',
    group: '基础组件',
    title: 'Overlay 背景遮罩',
    subtitle: 'Backdrop Alpha',
    desc: '用于弹窗、抽屉与引导浮层的半透明背景遮罩，提供三档不透明度（25% / 52% / 72%）。',
    code: `<Overlay open={open} opacity="medium" onClick={close}>
  <Card>遮罩居中内容</Card>
</Overlay>`,
    props: [
      { name: 'open', desc: '是否展示遮罩', type: 'boolean' },
      { name: 'opacity', desc: '遮罩透明度档位', type: "'light' | 'medium' | 'dark'", def: "'medium'" },
      { name: 'onClick', desc: '点击遮罩层回调', type: '() => void' },
    ],
  },
  navbar: {
    id: 'navbar',
    group: '导航组件',
    title: 'NavBar 导航栏',
    subtitle: 'Top Navigation Bar',
    desc: '覆盖 4 类移动端顶部导航结构：普通导航栏（返回/关闭/文字/双图标）、Tab 导航栏、自定义用户信息导航栏与复合扩展导航栏（Tab/搜索框）。',
    code: `<NavBar
  title="页面标题"
  leftIcon="back"
  right={<><Star2Icon size={18} /><ShareIcon size={18} /></>}
/>
<NavBar
  user={{ name: '小木曾雪菜', subtitle: 'UX Designer' }}
  right={<Button size="sm" pill>+ 关注</Button>}
/>`,
    props: [
      { name: 'leftIcon', desc: '左侧图标类型', type: "'back' | 'close' | 'none'", def: "'back'" },
      { name: 'title / center', desc: '居中标题或自定义 Tab 插槽', type: 'ReactNode', def: '-' },
      { name: 'right', desc: '右侧操作区（图标/文本/按钮）', type: 'ReactNode', def: '-' },
      { name: 'user', desc: '自定义用户信息栏配置', type: 'NavBarUser', def: '-' },
      { name: 'bottom', desc: '复合导航栏底部扩展区', type: 'ReactNode', def: '-' },
    ],
  },
  tabbar: {
    id: 'tabbar',
    group: '导航组件',
    title: 'TabBar 标签栏',
    subtitle: 'Bottom Tab Bar',
    desc: '移动端底部一级导航标签栏（56px），支持 4 项标准 App 标签栏（线框/实心高亮切换）与 5 项自定义样式（红点/数字角标）。',
    code: `<TabBar
  value={active}
  onChange={setActive}
  items={[
    { key: 'home', label: '首页', icon: <Home2Icon size={20} />, activeIcon: <HomeIcon size={20} /> },
    { key: 'fav', label: '收藏', icon: <HeartIcon size={20} />, activeIcon: <HeartFillIcon size={20} />, badge: 3 },
  ]}
/>`,
    props: [
      { name: 'items', desc: '标签配置数组（含 icon / activeIcon / badge）', type: 'TabBarItem[]' },
      { name: 'value / onChange', desc: '当前激活项 key 与切换回调', type: 'string / (key: string) => void' },
    ],
  },
  tabs: {
    id: 'tabs',
    group: '导航组件',
    title: 'Tabs 选项卡',
    subtitle: 'Nav / Line / Segmented',
    desc: '覆盖 Sketch 全部选项卡规范：导航标签栏（蓝字 / 放大加粗 / 绿色高亮）、顶部下划线标签栏（3 项、4 项等分与多项横向滚动）及分段切换器。',
    code: `<Tabs
  variant="line"
  value={tab}
  onChange={setTab}
  options={[
    { value: 't1', label: '标签页一' },
    { value: 't2', label: '标签页二' },
    { value: 't3', label: '标签页三' },
  ]}
/>`,
    props: [
      { name: 'variant', desc: '视觉形态', type: "'line' | 'nav' | 'segmented'", def: "'segmented'" },
      { name: 'activeTone', desc: '导航标签栏激活态风格', type: "'brand' | 'bold' | 'accent'", def: "'brand'" },
      { name: 'scrollable', desc: '超出屏幕宽度时支持横向滚动', type: 'boolean', def: 'false' },
    ],
  },
  dropdown: {
    id: 'dropdown',
    group: '导航组件',
    title: 'DropdownMenu 下拉菜单',
    subtitle: 'List & Tag Grid Filter',
    desc: '覆盖 Sketch 4 种下拉筛选形态：列表即选、列表带重置/确定按钮、3 列标签网格（浅底选中）与 3 列描边标签网格。',
    code: `<DropdownMenu
  items={[
    { key: 'tags', label: '标签筛选', mode: 'tags-outline', multiple: true, value, options, onChange },
  ]}
/>`,
    props: [
      { name: 'mode', desc: '下拉面板形态', type: "'list' | 'list-actions' | 'tags' | 'tags-outline'", def: "'list'" },
      { name: 'multiple', desc: '是否允许多选', type: 'boolean', def: 'false' },
      { name: 'defaultOpenKey', desc: '默认展开的筛选项 key', type: 'string | null', def: 'null' },
    ],
  },
  cascader: {
    id: 'cascader',
    group: '导航组件',
    title: 'Cascader 级联菜单',
    subtitle: '2-Col / 3-Col / Custom Width',
    desc: '支持 Sketch 顶部多列级联下拉面板（两级样式、三级等宽样式、自定义列宽，内置重置与确定操作栏），同时保留底部弹窗级联选择器。',
    code: `<CascaderMenu
  triggers={['菜单', '菜单', '菜单']}
  options={treeData}
  value={path}
  columnWidths={['24%', '30%', '46%']}
  onChange={(p, labels) => setPath(p)}
/>`,
    props: [
      { name: 'triggers', desc: '顶部筛选触发栏文案数组（决定级联列数）', type: 'string[]' },
      { name: 'options', desc: '树形级联数据', type: 'CascaderNode[]' },
      { name: 'columnWidths', desc: '自定义各列宽度比例', type: 'string[]', def: '均分' },
    ],
  },
  search: {
    id: 'search',
    group: '数据输入',
    title: 'SearchBar 搜索栏',
    subtitle: 'Default / Active / Filled',
    desc: '覆盖 Sketch 搜索栏全部 3 种状态：默认态、聚焦带取消态与已输入带清空按钮态。',
    code: `<SearchBar
  value={query}
  onChange={setQuery}
  icon={<SearchIcon size={16} />}
  showCancel
  placeholder="请输入搜索内容"
/>`,
    props: [
      { name: 'value / onChange', desc: '受控输入值与回调', type: 'string / (v: string) => void' },
      { name: 'showCancel', desc: '是否显示右侧取消按钮', type: 'boolean', def: 'false' },
      { name: 'cancelText', desc: '右侧取消按钮文案', type: 'string', def: "'取消'" },
    ],
  },
  picker: {
    id: 'picker',
    group: '数据输入',
    title: 'Picker 选择器',
    subtitle: 'Single / Multi-Column / Titled',
    desc: '覆盖 Sketch 单列选择、多列联动选择（省/市）与带标题三列选择（省/市/区），支持内联与底部弹出。',
    code: `<Picker
  open={open}
  title="选择城市"
  columns={[provinces, cities, districts]}
  multiValue={val}
  onMultiConfirm={setVal}
  onClose={close}
/>`,
    props: [
      { name: 'options', desc: '单列选项列表', type: '{ value: string; label: string }[]' },
      { name: 'columns', desc: '多列选项二维数组', type: '{ value: string; label: string }[][]' },
      { name: 'inline', desc: '是否内联平铺展示', type: 'boolean', def: 'false' },
    ],
  },
  datepicker: {
    id: 'datepicker',
    group: '数据输入',
    title: 'DatePicker 日期选择器',
    subtitle: 'DateTime / Date / Time / 12h',
    desc: '覆盖 Sketch 全部 4 种时间选择模式：日期与时间（5 列）、年月日（3 列）、时间（2 列）与 12 小时制（上午/下午）。',
    code: `<DatePicker
  open={open}
  mode="datetime"
  value={date}
  onConfirm={setDate}
  onClose={close}
/>`,
    props: [
      { name: 'mode', desc: '日期时间选择模式', type: "'date' | 'datetime' | 'time' | 'time12'", def: "'date'" },
      { name: 'value', desc: '[年, 月, 日] 三元组', type: '[number, number, number]' },
      { name: 'inline', desc: '是否内联展示', type: 'boolean', def: 'false' },
    ],
  },
  radio: {
    id: 'radio',
    group: '数据输入',
    title: 'Radio 单选框',
    subtitle: 'Dot / Checkmark / Disabled',
    desc: '覆盖 Sketch 4 种单选框形态：左侧圆点列表单选、带禁用项单选、右侧蓝勾列表单选与整体禁用态。',
    code: `<RadioGroup
  variant="check"
  value={val}
  onChange={setVal}
  options={[{ value: 'a', label: '单选一' }, { value: 'b', label: '单选二' }]}
/>`,
    props: [
      { name: 'variant', desc: '单选指示形态', type: "'dot' | 'check'", def: "'dot'" },
      { name: 'options', desc: '单选项数组（支持 disabled）', type: 'RadioOption[]' },
    ],
  },
  checkbox: {
    id: 'checkbox',
    group: '数据输入',
    title: 'Checkbox 复选框',
    subtitle: 'Round / Right / Square / Disabled',
    desc: '覆盖 Sketch 4 种复选框规范：左侧圆形多选、右侧圆形多选、自定义方形多选与禁用多选态。',
    code: `<Checkbox checked={on} onChange={setOn} shape="round" placement="right" label="右侧多选" />`,
    props: [
      { name: 'shape', desc: '复选框形状', type: "'round' | 'square'", def: "'round'" },
      { name: 'placement', desc: '勾选框左右位置', type: "'left' | 'right'", def: "'left'" },
      { name: 'disabled', desc: '禁用状态', type: 'boolean', def: 'false' },
    ],
  },
  switch: {
    id: 'switch',
    group: '数据输入',
    title: 'Switch 开关',
    subtitle: 'Base / Color / Loading',
    desc: '覆盖 Sketch 开关全部状态：关/开、关闭禁用/开启禁用、自定义颜色（品牌绿）与加载旋转态。',
    code: `<Switch checked={on} onChange={setOn} color="#1FCCAA" />
<Switch checked loading onChange={() => {}} />`,
    props: [
      { name: 'checked / onChange', desc: '开关受控状态', type: 'boolean / (v: boolean) => void' },
      { name: 'color', desc: '开启态自定义背景色', type: 'string', def: 'var(--sora-color-primary)' },
      { name: 'loading', desc: '滑块内显示加载指示器', type: 'boolean', def: 'false' },
    ],
  },
  input: {
    id: 'input',
    group: '数据输入',
    title: 'Input 输入框',
    subtitle: 'Cell / Required / Count / Format',
    desc: '覆盖 Sketch 输入框全套规范：基础行内表单、验证码按钮、必填红星、字数统计、无标题、带说明图标、上下布局、报错态及价格/重量/手机号/银行卡格式。',
    code: `<Input layout="horizontal" label="标题文字" required value={v} onChange={setV} placeholder="请输入内容" />
<Input layout="horizontal" label="价格" unit="元" value={price} onChange={setPrice} />`,
    props: [
      { name: 'layout', desc: '表单排列方向', type: "'horizontal' | 'vertical'", def: "'vertical'" },
      { name: 'required', desc: '标题旁显示必填红星 *', type: 'boolean', def: 'false' },
      { name: 'showCount / maxLength', desc: '行内实时字数统计', type: 'boolean / number', def: 'false' },
      { name: 'unit / suffix', desc: '右侧单位文案或操作插槽', type: 'string / ReactNode', def: '-' },
    ],
  },
  textarea: {
    id: 'textarea',
    group: '数据输入',
    title: 'Textarea 文本域',
    subtitle: 'Count / Disabled / Error',
    desc: '覆盖 Sketch 文本域 4 种状态：默认带字数统计、已输入态、禁用只读态与错误提示态。',
    code: `<Textarea label="标题文字" value={bio} onChange={setBio} maxLength={100} placeholder="请输入内容" />`,
    props: [
      { name: 'maxLength / showCount', desc: '最大字数限制与右下角计数', type: 'number / boolean', def: '- / true' },
      { name: 'disabled', desc: '禁用状态', type: 'boolean', def: 'false' },
      { name: 'error', desc: '底部错误提示文案', type: 'string', def: '-' },
    ],
  },
  slider: {
    id: 'slider',
    group: '数据输入',
    title: 'Slider 滑动选择',
    subtitle: 'Single & Range Slider',
    desc: '覆盖 Sketch 基础单滑块与区间双滑块两种形态，实时反馈选中百分比与区间数值。',
    code: `<Slider value={val} onChange={setVal} />
<Slider range value={0} onChange={() => {}} rangeValue={[20, 75]} onRangeChange={setRange} />`,
    props: [
      { name: 'value / onChange', desc: '单滑块受控数值', type: 'number / (v: number) => void' },
      { name: 'range / rangeValue', desc: '开启双滑块区间选择', type: 'boolean / [number, number]', def: 'false' },
    ],
  },
  stepper: {
    id: 'stepper',
    group: '数据输入',
    title: 'Stepper 步进器',
    subtitle: 'Base / Unit / Disabled',
    desc: '覆盖 Sketch 步进器 3 种形态：基础数量步进、带单位标题（下限禁用减号）与整体禁用态。',
    code: `<Stepper value={qty} onChange={setQty} min={0} max={99} />`,
    props: [
      { name: 'value / onChange', desc: '当前数值与回调', type: 'number / (v: number) => void' },
      { name: 'min / max / step', desc: '边界与步长', type: 'number', def: '0 / 99 / 1' },
      { name: 'disabled', desc: '整体禁用态', type: 'boolean', def: 'false' },
    ],
  },
  rate: {
    id: 'rate',
    group: '数据输入',
    title: 'Rate 评分',
    subtitle: 'Interactive / ReadOnly / Label',
    desc: '覆盖 Sketch 评分规范：基础星级点击、只读展示、带文字评价（一般）与带分值（3 分）辅助文案。',
    code: `<Rate value={score} onChange={setScore} extra={\`\${score} 分\`} />`,
    props: [
      { name: 'value / onChange', desc: '当前星级与变更回调', type: 'number / (v: number) => void' },
      { name: 'count', desc: '星星总数', type: 'number', def: '5' },
      { name: 'extra', desc: '右侧辅助评价文案', type: 'ReactNode', def: '-' },
    ],
  },
  upload: {
    id: 'upload',
    group: '数据输入',
    title: 'Upload 上传',
    subtitle: 'Media Uploader',
    desc: '移动端九宫格图片/附件上传器，支持预览角标删除与最大数量上限控制。',
    code: `<Upload
  files={files}
  maxCount={4}
  onAdd={addMockFile}
  onRemove={removeFile}
/>`,
    props: [
      { name: 'files', desc: '已上传文件列表', type: 'UploadFileItem[]' },
      { name: 'maxCount', desc: '最大上传数量', type: 'number', def: '4' },
    ],
  },
  list: {
    id: 'list',
    group: '信息展示',
    title: 'List 列表',
    subtitle: 'Single / Icon / Avatar / Multiline',
    desc: '覆盖 Sketch 列表全部结构：普通单行列表、右侧辅助信息列表、前置图标列表、头像列表与多行标题+副文案列表。',
    code: `<List>
  <ListItem title="单行标题" extra="辅助信息" />
  <ListItem title="多行标题" description="次级说明文案，支持折行展示" icon={<Star2Icon size={18} />} />
</List>`,
    props: [
      { name: 'title / description', desc: '主标题与多行副文案', type: 'string / string' },
      { name: 'icon / extra', desc: '左侧图标/头像与右侧辅助区', type: 'ReactNode' },
      { name: 'arrow', desc: '是否显示右箭头', type: 'boolean', def: 'true' },
    ],
  },
  avatar: {
    id: 'avatar',
    group: '信息展示',
    title: 'Avatar 头像',
    subtitle: 'Square & Circle / Card Usage',
    desc: '提供圆角方形与圆形两套轮廓、5 档尺寸（XS 24 ~ XL 56px）及默认占位态，并展示在列表行与人物信息卡片中的典型组合。',
    code: `<Avatar name="林清禾" size="lg" shape="rounded" color="#3072F6" />
<Avatar name="陈屿" size="md" shape="circle" color="#1FCCAA" />`,
    props: [
      { name: 'size', desc: '5 档头像尺寸', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", def: "'md'" },
      { name: 'shape', desc: '圆角方形或圆形', type: "'rounded' | 'circle'", def: "'circle'" },
      { name: 'color / src / name', desc: '背景色、图片地址或首字占位', type: 'string', def: '-' },
    ],
  },
  badge: {
    id: 'badge',
    group: '信息展示',
    title: 'Badge 徽标',
    subtitle: 'Dot / Counter / Pill',
    desc: '用于图标右上角或列表右侧的状态提醒，支持小红点、数字气泡（8 / 99+）与短文案角标（NEW / 热）。',
    code: `<Badge dot><Home2Icon size={22} /></Badge>
<Badge count={8}><Star2Icon size={22} /></Badge>
<Badge count="99+"><SettingsIcon size={22} /></Badge>`,
    props: [
      { name: 'dot', desc: '红点提示模式', type: 'boolean', def: 'false' },
      { name: 'count', desc: '数字或短文案气泡', type: 'number | string', def: '-' },
      { name: 'tone', desc: '行内语义徽章色系', type: "'brand' | 'success' | 'warning' | 'danger' | 'neutral'", def: "'brand'" },
    ],
  },
  card: {
    id: 'card',
    group: '信息展示',
    title: 'Card 卡片',
    subtitle: 'Prompt / Status / Profile / Summary',
    desc: '提炼 Sketch 卡片的 4 类核心结构骨架（功能引导卡、状态居中卡、人物资料卡、订单/明细汇总卡），以干净的通用视觉内容承载。',
    code: `<Card>
  <div className="sim-label">明细汇总</div>
  {/* 键值信息行与底部操作 */}
</Card>`,
    props: [
      { name: 'className', desc: '自定义卡片容器样式类', type: 'string', def: '-' },
      { name: 'children', desc: '卡片内部结构插槽', type: 'ReactNode' },
    ],
  },
  notice: {
    id: 'notice',
    group: '信息展示',
    title: 'NoticeBar 通告栏',
    subtitle: 'Align / Arrow / Action / Tones',
    desc: '覆盖 Sketch 通告栏全部变体：居中/左对齐、带图标、带右箭头、可关闭、右侧胶囊按钮、多行折行与 4 套语义配色。',
    code: `<NoticeBar tone="warning" arrow>通知栏，这是一条可跳转通知</NoticeBar>
<NoticeBar tone="brand" closable>这是一条可关闭的品牌色通知</NoticeBar>`,
    props: [
      { name: 'tone', desc: '语义色调', type: "'warning' | 'brand' | 'success' | 'danger'", def: "'warning'" },
      { name: 'showIcon / arrow / closable', desc: '前缀图标、右箭头与关闭按钮', type: 'boolean' },
      { name: 'wrap / align', desc: '多行换行与对齐方式', type: "boolean / 'left' | 'center'" },
    ],
  },
  tag: {
    id: 'tag',
    group: '信息展示',
    title: 'Tag 标签',
    subtitle: 'Solid / Soft / Outline / Closable',
    desc: '4 套语义色搭配实底、浅底、描边三种填充形态，支持可关闭移除交互。',
    code: `<Tag tone="brand" variant="solid">实底标签</Tag>
<Tag tone="success" variant="soft">浅底标签</Tag>
<Tag tone="warning" variant="outline" closable>可关闭</Tag>`,
    props: [
      { name: 'tone', desc: '语义色系', type: "'brand' | 'success' | 'warning' | 'danger' | 'neutral'", def: "'brand'" },
      { name: 'variant', desc: '填充风格', type: "'soft' | 'solid' | 'outline'", def: "'soft'" },
      { name: 'closable', desc: '是否可关闭', type: 'boolean', def: 'false' },
    ],
  },
  steps: {
    id: 'steps',
    group: '信息展示',
    title: 'Steps 步骤条',
    subtitle: 'Horizontal / Error / Vertical',
    desc: '覆盖 Sketch 全部 3 种步骤条规范：横向进度步骤条、错误状态（红叉高亮）与竖向时间轴步骤条。',
    code: `<Steps current={1} items={steps} />
<Steps current={1} status="error" items={steps} />
<Steps current={1} direction="vertical" items={steps} />`,
    props: [
      { name: 'items', desc: '步骤节点列表', type: '{ title: string; description?: string }[]' },
      { name: 'current', desc: '当前所在步骤索引（从 0 开始）', type: 'number' },
      { name: 'direction', desc: '横向或竖向布局', type: "'horizontal' | 'vertical'", def: "'horizontal'" },
      { name: 'status', desc: '当前节点状态', type: "'process' | 'error'", def: "'process'" },
    ],
  },
  dialog: {
    id: 'dialog',
    group: '信息反馈',
    title: 'Dialog 弹窗',
    subtitle: 'Modal Confirmation',
    desc: '强阻断确认对话框，支持单按钮通知、双按钮确认与危险操作高亮。点击右侧手机内按钮实时体验。',
    code: `<Dialog
  open={open}
  title="确认删除草稿？"
  content="删除后将无法恢复，请确认是否继续。"
  cancelText="取消"
  confirmText="删除"
  danger
  onCancel={close}
  onConfirm={submit}
/>`,
    props: [
      { name: 'open', desc: '控制显示隐藏', type: 'boolean' },
      { name: 'title / content', desc: '标题与正文内容', type: 'string / ReactNode' },
      { name: 'danger', desc: '确认按钮使用危险红色', type: 'boolean', def: 'false' },
    ],
  },
  sheet: {
    id: 'sheet',
    group: '信息反馈',
    title: 'ActionSheet 动作面板',
    subtitle: 'Bottom Sheet Menu',
    desc: '从底部弹出的移动端操作清单，支持说明文案、带图标选项、禁用态与危险操作高亮。',
    code: `<ActionSheet
  open={open}
  title="选择操作"
  actions={[
    { key: 'copy', label: '复制链接', description: '写入剪贴板' },
    { key: 'delete', label: '删除', danger: true },
  ]}
  onSelect={handle}
  onClose={close}
/>`,
    props: [
      { name: 'open', desc: '控制面板展开', type: 'boolean' },
      { name: 'actions', desc: '操作选项（支持 icon / disabled / danger）', type: 'ActionSheetItem[]' },
      { name: 'onSelect', desc: '点击某一项回调', type: '(key: string) => void' },
    ],
  },
  share: {
    id: 'share',
    group: '信息反馈',
    title: 'ShareSheet 分享面板',
    subtitle: 'Activity Sheet Grid',
    desc: '4 列圆形宫格底部动作/分享面板，适用于社交分享、保存海报、复制链接与扩展工具入口。',
    code: `<ShareSheet
  open={open}
  title="分享到"
  options={[
    { key: 'wechat', label: '微信好友', icon: <Home2Icon size={20} /> },
    { key: 'copy', label: '复制链接', icon: <AddIcon size={20} /> },
  ]}
  onSelect={handle}
  onClose={close}
/>`,
    props: [
      { name: 'open', desc: '控制面板展开', type: 'boolean' },
      { name: 'options', desc: '宫格图标选项列表', type: 'ShareSheetOption[]' },
      { name: 'onSelect', desc: '点击宫格项回调', type: '(key: string) => void' },
    ],
  },
  toast: {
    id: 'toast',
    group: '信息反馈',
    title: 'Toast 轻提示',
    subtitle: 'Non-Blocking Feedback',
    desc: '轻量级无阻断状态反馈，支持纯文字、成功、失败与加载中四种状态。',
    code: `<Toast open={visible} type="success" message="保存成功" />`,
    props: [
      { name: 'open', desc: '是否显示', type: 'boolean' },
      { name: 'type', desc: '图标类型', type: "'info' | 'success' | 'danger' | 'loading'", def: "'info'" },
      { name: 'message', desc: '提示文案', type: 'string' },
    ],
  },
  popover: {
    id: 'popover',
    group: '信息反馈',
    title: 'Popover 气泡',
    subtitle: 'Contextual Menu',
    desc: '点击触发元素后弹出的轻量气泡菜单，支持深色与浅色两套样式。',
    code: `<Popover
  open={open}
  onOpenChange={setOpen}
  theme="dark"
  actions={[{ key: 'scan', label: '扫一扫' }, { key: 'share', label: '分享' }]}
  onSelect={handle}
>
  <Button size="sm">点击弹出气泡</Button>
</Popover>`,
    props: [
      { name: 'theme', desc: '气泡深浅风格', type: "'dark' | 'light'", def: "'dark'" },
      { name: 'actions', desc: '气泡操作列表', type: '{ key: string; label: string }[]' },
    ],
  },
  result: {
    id: 'result',
    group: '信息反馈',
    title: 'Result 结果页插画',
    subtitle: '11 Status Illustrations',
    desc: '从 Sketch 小插画规范无损导出的 11 套矢量状态插画（6 套结果页 + 5 套轻弹窗图标），覆盖成功、失败、打包、维护、退款、提醒等常见反馈场景。',
    code: `<Result
  illustration="result-success"
  action={<Button size="sm" pill>返回首页</Button>}
/>`,
    props: [
      { name: 'illustration', desc: '11 种内置状态/结果矢量插画', type: "'result-success' | 'result-error' | 'dialog-bell' | ...", def: "'result-success'" },
      { name: 'title / description', desc: '主副提示文案', type: 'string', def: '按插画自动匹配' },
      { name: 'action', desc: '底部主操作按钮', type: 'ReactNode', def: '-' },
    ],
  },
  empty: {
    id: 'empty',
    group: '空状态',
    title: 'Empty 缺省页',
    subtitle: '20 Vector Illustrations',
    desc: '从 Sketch 200×200 原稿无损导出 20 套通用矢量缺省插画，支持点击切换并在右侧手机内实时预览。',
    code: `<Empty
  variant="search"
  action={<Button size="sm" pill>重置筛选</Button>}
/>`,
    props: [
      { name: 'variant', desc: '13 种内置通用矢量插画', type: "'data' | 'search' | 'network' | 'content' | 'history' | ...", def: "'data'" },
      { name: 'title / description', desc: '覆盖默认主副提示文案', type: 'string', def: '按 variant 自动匹配' },
      { name: 'action', desc: '底部引导按钮', type: 'ReactNode', def: '-' },
    ],
  },
};

export const ComponentsGallery: React.FC<{ onCopy: (text: string, label: string) => void }> = ({ onCopy }) => {
  const [active, setActive] = useState<CompId>('button');

  // Interactive states inside the mobile simulator
  const [loadingBtn, setLoadingBtn] = useState(false);
  const [chips, setChips] = useState<string[]>(['Design Tokens', 'Icons']);
  const [tab, setTab] = useState('all');
  const [tabBar, setTabBar] = useState('home');
  const [nameVal, setNameVal] = useState('Sora Designer');
  const [errVal, setErrVal] = useState('abc');
  const [bioVal, setBioVal] = useState('一套面向移动端的开源设计系统。');
  const [searchVal, setSearchVal] = useState('');
  const [sw1, setSw1] = useState(true);
  const [sw2, setSw2] = useState(false);
  const [ck1, setCk1] = useState(true);
  const [ck2, setCk2] = useState(false);
  const [radio, setRadio] = useState('react');
  const [qty, setQty] = useState(2);
  const [slider, setSlider] = useState(64);
  const [sliderRange, setSliderRange] = useState<[number, number]>([20, 72]);
  const [rate, setRate] = useState(4);
  const [rateText, setRateText] = useState(3);
  const [searchFocusedVal, setSearchFocusedVal] = useState('');
  const [searchFilledVal, setSearchFilledVal] = useState('设计系统');
  const [pickerTab, setPickerTab] = useState<'single' | 'multi' | 'titled'>('single');
  const [pickerMulti, setPickerMulti] = useState<string[]>(['hb', 'wh', 'wc']);
  const [dateMode, setDateMode] = useState<'datetime' | 'date' | 'time' | 'time12'>('datetime');
  const [radioCheck, setRadioCheck] = useState('r1');
  const [ck3, setCk3] = useState(true);
  const [swGreen, setSwGreen] = useState(true);
  const [inBasic, setInBasic] = useState('Sora Design');
  const [inCode, setInCode] = useState('');
  const [inCount, setInCount] = useState('这是带字数统计的文本');
  const [inPrice, setInPrice] = useState('128.00');
  const [inWeight, setInWeight] = useState('500');
  const [inPhone, setInPhone] = useState('157 2185 8892');
  const [inCard, setInCard] = useState('6217 0001 2345 6789');
  const [qtyUnit, setQtyUnit] = useState(0);
  const [showNotice, setShowNotice] = useState(true);
  const [stepCur, setStepCur] = useState(1);
  const [tags, setTags] = useState(['移动端', '开源', 'React']);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<'confirm' | 'danger' | 'vertical' | 'input' | 'illus'>('confirm');
  const [dialogInput, setDialogInput] = useState('');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetIconMode, setSheetIconMode] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [toastState, setToastState] = useState<{
    open: boolean;
    type: 'info' | 'success' | 'warning' | 'danger' | 'loading';
    layout: 'horizontal' | 'vertical';
    msg: string;
  }>({
    open: false,
    type: 'success',
    layout: 'horizontal',
    msg: '操作成功',
  });
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [overlayOpacity, setOverlayOpacity] = useState<'light' | 'medium' | 'dark'>('medium');
  const [ddCat, setDdCat] = useState('opt1');
  const [ddSort, setDdSort] = useState('default');
  const [ddMode, setDdMode] = useState<'list' | 'list-actions' | 'tags' | 'tags-outline'>('list');
  const [ddTags, setDdTags] = useState<string[]>(['t1']);
  const [navSubTab, setNavSubTab] = useState('sub');
  const [navSearch, setNavSearch] = useState('');
  const [navFollowed, setNavFollowed] = useState(false);
  const [appTabBar, setAppTabBar] = useState('home');
  const [customTabBar, setCustomTabBar] = useState('home');
  const [navTabsVal, setNavTabsVal] = useState('sub');
  const [lineTab3, setLineTab3] = useState('t1');
  const [lineTab4, setLineTab4] = useState('t1');
  const [lineTabScroll, setLineTabScroll] = useState('t1');
  const [casVariant, setCasVariant] = useState<'two' | 'three' | 'custom'>('two');
  const [cas2Val, setCas2Val] = useState<string[]>(['l1-3', 'l2-3']);
  const [cas3Val, setCas3Val] = useState<string[]>(['l1-3', 'l2-5', 'l3-3']);
  const [cascaderOpen, setCascaderOpen] = useState(false);
  const [cascaderVal, setCascaderVal] = useState<string[]>(['bj', 'hd']);
  const [cascaderLabel, setCascaderLabel] = useState('北京 / 海淀区');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerVal, setPickerVal] = useState('shanghai');
  const [dateOpen, setDateOpen] = useState(false);
  const [dateVal, setDateVal] = useState<[number, number, number]>([2026, 12, 9]);
  const [files, setFiles] = useState([
    { id: '1', label: 'IMG_01', color: '#3072F6' },
    { id: '2', label: 'IMG_02', color: '#1FCCAA' },
  ]);
  const [popDark, setPopDark] = useState(false);
  const [popLight, setPopLight] = useState(false);
  const [emptyVariant, setEmptyVariant] = useState<EmptyVariant>('data');
  const [resultIllus, setResultIllus] = useState<ResultIllustration>('result-success');

  const doc = DOCS[active];

  const triggerToast = (
    type: 'info' | 'success' | 'warning' | 'danger' | 'loading',
    msg: string,
    layout: 'horizontal' | 'vertical' = 'horizontal'
  ) => {
    setToastState({ open: true, type, layout, msg });
    window.setTimeout(() => setToastState((prev) => ({ ...prev, open: false })), 1800);
  };

  const renderSimulatorBody = () => {
    switch (active) {
      case 'button':
        return (
          <>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="sim-label">尺寸与通栏</div>
              <Button
                variant="primary"
                size="lg"
                block
                loading={loadingBtn}
                icon={<AddIcon size={18} />}
                onClick={() => {
                  setLoadingBtn(true);
                  window.setTimeout(() => setLoadingBtn(false), 1200);
                }}
              >
                {loadingBtn ? '提交中...' : 'Large 48px · 测试 Loading'}
              </Button>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                <Button variant="primary" size="md">Medium 40px</Button>
                <Button variant="primary" size="sm">Small 32px</Button>
              </div>
            </Card>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="sim-label">变体与胶囊形态</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <Button variant="primary" pill size="sm">胶囊按钮</Button>
                <Button variant="primary" disabled size="sm">禁用态</Button>
              </div>
            </Card>
          </>
        );

      case 'chips':
        return (
          <Card>
            <div className="sim-label">点击多选筛选</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['Design Tokens', 'Icons', 'Dark Mode', 'Mobile', 'TypeScript'].map((item) => {
                const on = chips.includes(item);
                return (
                  <Chip
                    key={item}
                    selected={on}
                    icon={on ? <CheckIcon size={14} /> : undefined}
                    onClick={() =>
                      setChips((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]))
                    }
                  >
                    {item}
                  </Chip>
                );
              })}
            </div>
          </Card>
        );

      case 'divider':
        return (
          <Card style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <Divider />
            <Divider label="常规分割文案" />
            <Divider dashed label="虚线分割线" />
          </Card>
        );

      case 'overlay':
        return (
          <Card style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="sim-label">三档遮罩不透明度</div>
            {(['light', 'medium', 'dark'] as const).map((op) => (
              <Button
                key={op}
                variant={op === 'medium' ? 'primary' : 'outline'}
                block
                onClick={() => {
                  setOverlayOpacity(op);
                  setOverlayOpen(true);
                }}
              >
                打开 {op} 遮罩
              </Button>
            ))}
          </Card>
        );

      case 'dropdown': {
        const listOptions = [
          { value: 'opt1', label: '选项一' },
          { value: 'opt2', label: '选项二' },
          { value: 'opt3', label: '选项三' },
        ];
        const tagOptions = Array.from({ length: 9 }, (_, i) => ({
          value: `t${i + 1}`,
          label: `选项名称 ${i + 1}`,
        }));
        const isTags = ddMode === 'tags' || ddMode === 'tags-outline';
        return (
          <>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="sim-label">切换 4 种 Sketch 下拉形态</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {(
                  [
                    ['list', '列表样式'],
                    ['list-actions', '列表带按钮'],
                    ['tags', '标签网格'],
                    ['tags-outline', '描边标签'],
                  ] as const
                ).map(([k, label]) => (
                  <Chip key={k} selected={ddMode === k} onClick={() => setDdMode(k)}>
                    {label}
                  </Chip>
                ))}
              </div>
            </Card>
            <DropdownMenu
              key={ddMode}
              defaultOpenKey="cat"
              items={[
                {
                  key: 'cat',
                  label: '菜单',
                  mode: ddMode,
                  multiple: isTags,
                  value: isTags ? ddTags : ddCat,
                  onChange: isTags ? setDdTags : setDdCat,
                  options: isTags ? tagOptions : listOptions,
                },
                {
                  key: 'sort',
                  label: '菜单',
                  mode: 'list',
                  value: ddSort,
                  onChange: setDdSort,
                  options: [
                    { value: 'default', label: '默认排序' },
                    { value: 'latest', label: '最新发布' },
                    { value: 'popular', label: '最多使用' },
                  ],
                },
              ]}
            />
          </>
        );
      }

      case 'cascader': {
        const makeCol = (prefix: string, count: number, childFactory?: (i: number) => any[]) =>
          Array.from({ length: count }, (_, i) => ({
            value: `${prefix}-${i + 1}`,
            label: `选项${['一', '二', '三', '四', '五', '六', '七'][i] ?? i + 1}`,
            children: childFactory ? childFactory(i) : undefined,
          }));

        const twoLevelData = makeCol('l1', 7, () => makeCol('l2', 7));
        const threeLevelData = makeCol('l1', 7, () =>
          makeCol('l2', 7, () => makeCol('l3', 7))
        );

        return (
          <>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="sim-label">切换 3 种 Sketch 级联形态</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {(
                  [
                    ['two', '两级样式'],
                    ['three', '三级样式'],
                    ['custom', '自定义列宽'],
                  ] as const
                ).map(([k, label]) => (
                  <Chip key={k} selected={casVariant === k} onClick={() => setCasVariant(k)}>
                    {label}
                  </Chip>
                ))}
              </div>
            </Card>

            {casVariant === 'two' && (
              <CascaderMenu
                key="two"
                triggers={['菜单', '菜单']}
                options={twoLevelData}
                value={cas2Val}
                onChange={(path, labels) => {
                  setCas2Val(path);
                  triggerToast('success', `已选：${labels.join(' / ')}`);
                }}
              />
            )}

            {casVariant === 'three' && (
              <CascaderMenu
                key="three"
                triggers={['菜单', '菜单', '菜单']}
                options={threeLevelData}
                value={cas3Val}
                onChange={(path, labels) => {
                  setCas3Val(path);
                  triggerToast('success', `已选：${labels.join(' / ')}`);
                }}
              />
            )}

            {casVariant === 'custom' && (
              <CascaderMenu
                key="custom"
                triggers={['菜单', '菜单', '菜单']}
                options={threeLevelData}
                value={cas3Val}
                columnWidths={['24%', '30%', '46%']}
                onChange={(path, labels) => {
                  setCas3Val(path);
                  triggerToast('success', `已选：${labels.join(' / ')}`);
                }}
              />
            )}

            <List>
              <ListItem
                title="底部弹窗级联"
                extra={cascaderLabel}
                onClick={() => setCascaderOpen(true)}
              />
            </List>
          </>
        );
      }

      case 'search':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="sim-label">默认样式</div>
              <SearchBar
                value={searchVal}
                onChange={setSearchVal}
                icon={<SearchIcon size={16} />}
                placeholder="请输入搜索内容"
              />
            </Card>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="sim-label">聚焦样式（带取消按钮）</div>
              <SearchBar
                value={searchFocusedVal}
                onChange={setSearchFocusedVal}
                icon={<SearchIcon size={16} />}
                showCancel
                placeholder="请输入搜索内容"
              />
            </Card>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="sim-label">已输入样式（带清空 + 取消）</div>
              <SearchBar
                value={searchFilledVal}
                onChange={setSearchFilledVal}
                icon={<SearchIcon size={16} />}
                showCancel
                placeholder="请输入搜索内容"
              />
            </Card>
          </div>
        );

      case 'picker':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="sim-label">切换 3 种 Sketch 选择器形态</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {(
                  [
                    ['single', '单列选择'],
                    ['multi', '两列联动'],
                    ['titled', '三列带标题'],
                  ] as const
                ).map(([k, label]) => (
                  <Chip key={k} selected={pickerTab === k} onClick={() => setPickerTab(k)}>
                    {label}
                  </Chip>
                ))}
              </div>
            </Card>

            {pickerTab === 'single' && (
              <Picker
                inline
                open
                value={pickerVal}
                options={[
                  { value: 'beijing', label: '北京' },
                  { value: 'shanghai', label: '上海' },
                  { value: 'hangzhou', label: '杭州' },
                  { value: 'shenzhen', label: '深圳' },
                  { value: 'chengdu', label: '成都' },
                ]}
                onConfirm={(v) => {
                  setPickerVal(v);
                  triggerToast('success', `已选择：${v}`);
                }}
                onClose={() => {}}
              />
            )}

            {pickerTab === 'multi' && (
              <Picker
                inline
                open
                value=""
                options={[]}
                columns={[
                  [
                    { value: 'hb', label: '湖北省' },
                    { value: 'sd', label: '山东省' },
                    { value: 'zj', label: '浙江省' },
                  ],
                  [
                    { value: 'wh', label: '武汉市' },
                    { value: 'qd', label: '青岛市' },
                    { value: 'hz', label: '杭州市' },
                  ],
                ]}
                multiValue={pickerMulti.slice(0, 2)}
                onConfirm={() => {}}
                onMultiConfirm={(vals) => {
                  setPickerMulti([vals[0], vals[1], pickerMulti[2]]);
                  triggerToast('success', '已确认两列选择');
                }}
                onClose={() => {}}
              />
            )}

            {pickerTab === 'titled' && (
              <Picker
                inline
                open
                title="选择城市"
                value=""
                options={[]}
                columns={[
                  [
                    { value: 'hb', label: '湖北省' },
                    { value: 'zj', label: '浙江省' },
                    { value: 'js', label: '江苏省' },
                  ],
                  [
                    { value: 'wh', label: '武汉市' },
                    { value: 'xy', label: '襄阳市' },
                    { value: 'yc', label: '宜昌市' },
                  ],
                  [
                    { value: 'wc', label: '武昌区' },
                    { value: 'hs', label: '洪山区' },
                    { value: 'jh', label: '江汉区' },
                  ],
                ]}
                multiValue={pickerMulti}
                onConfirm={() => {}}
                onMultiConfirm={(vals) => {
                  setPickerMulti(vals);
                  triggerToast('success', '已确认省市区');
                }}
                onClose={() => {}}
              />
            )}

            <List>
              <ListItem title="底部弹窗呼起" extra="点击体验" onClick={() => setPickerOpen(true)} />
            </List>
          </div>
        );

      case 'datepicker':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="sim-label">切换 4 种 Sketch 日期时间模式</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {(
                  [
                    ['datetime', '日期与时间'],
                    ['date', '年月日'],
                    ['time', '24小时制'],
                    ['time12', '12小时制'],
                  ] as const
                ).map(([k, label]) => (
                  <Chip key={k} selected={dateMode === k} onClick={() => setDateMode(k)}>
                    {label}
                  </Chip>
                ))}
              </div>
            </Card>

            <DatePicker
              inline
              open
              mode={dateMode}
              title={
                dateMode === 'datetime'
                  ? '选择日期时间'
                  : dateMode === 'date'
                    ? '选择日期'
                    : '选择时间'
              }
              value={dateVal}
              onConfirm={(v) => {
                setDateVal(v);
                triggerToast('success', `已确认：${v.join('-')}`);
              }}
              onClose={() => {}}
            />

            <List>
              <ListItem
                title="底部弹窗呼起"
                extra={`${dateVal[0]}-${String(dateVal[1]).padStart(2, '0')}-${String(dateVal[2]).padStart(2, '0')}`}
                onClick={() => setDateOpen(true)}
              />
            </List>
          </div>
        );

      case 'upload':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="sim-label">基础样式（最多 4 张）</div>
              <Upload
                files={files}
                maxCount={4}
                onAdd={() => {
                  const palette = ['#3072F6', '#1FCCAA', '#FF8201', '#F6B430'];
                  const nextId = String(Date.now());
                  setFiles((prev) => [
                    ...prev,
                    { id: nextId, label: `IMG_0${prev.length + 1}`, color: palette[prev.length % palette.length] },
                  ]);
                }}
                onRemove={(id) => setFiles((prev) => prev.filter((f) => f.id !== id))}
              />
            </Card>

            <Card style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="sim-label">拍照上传样式</div>
              <Upload
                files={files.slice(0, 2)}
                maxCount={4}
                addIcon="camera"
                onAdd={() => triggerToast('info', '呼起相机拍照')}
                onRemove={(id) => setFiles((prev) => prev.filter((f) => f.id !== id))}
              />
            </Card>

            <Card style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="sim-label">加载中 / 加载失败 / 占位态</div>
              <Upload
                files={[
                  { id: 'u1', label: 'Loading', color: '', status: 'loading' },
                  { id: 'u2', label: '失败', color: '', status: 'error' },
                  { id: 'u3', label: '占位', color: '', status: 'placeholder' },
                ]}
                maxCount={3}
                onAdd={() => {}}
                onRemove={() => {}}
              />
            </Card>
          </div>
        );

      case 'popover':
        return (
          <Card style={{ display: 'flex', justifyContent: 'space-around', padding: '28px 12px 136px' }}>
            <Popover
              open={popDark}
              onOpenChange={(v) => {
                setPopDark(v);
                if (v) setPopLight(false);
              }}
              theme="dark"
              content="这是一段气泡提示内容"
            >
              <Button size="sm" variant="primary">深色提示气泡</Button>
            </Popover>

            <Popover
              open={popLight}
              onOpenChange={(v) => {
                setPopLight(v);
                if (v) setPopDark(false);
              }}
              theme="light"
              actions={[
                { key: 'fav', label: '收藏', icon: <Star2Icon size={15} /> },
                { key: 'set', label: '设置', icon: <SettingsIcon size={15} /> },
                { key: 'help', label: '帮助中心', icon: <QuestionCircleIcon size={15} /> },
              ]}
              onSelect={(k) => triggerToast('info', `已点击：${k}`)}
            >
              <Button size="sm" variant="outline">浅色图标菜单</Button>
            </Popover>
          </Card>
        );

      case 'navbar':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="sim-label" style={{ padding: '0 4px' }}>普通导航栏</div>
            <NavBar title="标题" />
            <NavBar
              title="标题"
              right={
                <button type="button" className="sora-navbar__icon-btn" aria-label="收藏">
                  <Star2Icon size={18} />
                </button>
              }
            />
            <NavBar
              title="标题"
              leftIcon="close"
              right={
                <button type="button" className="sora-navbar__icon-btn" aria-label="收藏">
                  <Star2Icon size={18} />
                </button>
              }
            />
            <NavBar
              title="标题"
              right={
                <button type="button" className="sora-navbar__action">
                  文本
                </button>
              }
            />
            <NavBar
              title="标题"
              right={
                <button type="button" className="sora-navbar__action">
                  <ShareIcon size={15} />
                  <span>分享</span>
                </button>
              }
            />
            <NavBar
              title="标题"
              right={
                <>
                  <button type="button" className="sora-navbar__icon-btn" aria-label="收藏">
                    <Star2Icon size={18} />
                  </button>
                  <button type="button" className="sora-navbar__icon-btn" aria-label="分享">
                    <ShareIcon size={18} />
                  </button>
                </>
              }
            />

            <div className="sim-label" style={{ padding: '6px 4px 0' }}>Tab 导航栏</div>
            <NavBar
              leftIcon="none"
              left={<Avatar name="S" size="sm" />}
              center={
                <div style={{ display: 'flex', gap: 18 }}>
                  {[
                    { value: 'sub', label: '订阅' },
                    { value: 'rec', label: '推荐' },
                  ].map((it) => (
                    <button
                      key={it.value}
                      type="button"
                      onClick={() => setNavSubTab(it.value)}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                        fontSize: 14,
                        fontWeight: navSubTab === it.value ? 600 : 400,
                        color: navSubTab === it.value ? 'var(--sora-color-primary)' : 'var(--sora-text-tertiary)',
                        borderBottom: navSubTab === it.value ? '2px solid var(--sora-color-primary)' : '2px solid transparent',
                        paddingBottom: 2,
                      }}
                    >
                      {it.label}
                    </button>
                  ))}
                </div>
              }
              right={
                <button type="button" className="sora-navbar__icon-btn" aria-label="收藏">
                  <Star2Icon size={18} />
                </button>
              }
            />

            <div className="sim-label" style={{ padding: '6px 4px 0' }}>自定义导航栏</div>
            <NavBar
              user={{ name: 'Sora 设计师', subtitle: 'UX / Design System', avatarText: 'S' }}
              right={
                <>
                  <button type="button" className="sora-navbar__icon-btn" aria-label="收藏">
                    <Star2Icon size={18} />
                  </button>
                  <button type="button" className="sora-navbar__icon-btn" aria-label="更多">
                    <More2Icon size={18} />
                  </button>
                </>
              }
            />
            <NavBar
              user={{ name: 'Sora 设计师', badge: 'Pro', avatarText: 'S', avatarColor: '#1FCCAA' }}
              right={
                <>
                  <Button
                    size="sm"
                    pill
                    variant={navFollowed ? 'secondary' : 'primary'}
                    onClick={() => setNavFollowed((v) => !v)}
                  >
                    {navFollowed ? '已关注' : '+ 关注'}
                  </Button>
                  <button type="button" className="sora-navbar__icon-btn" aria-label="更多">
                    <More2Icon size={18} />
                  </button>
                </>
              }
            />

            <div className="sim-label" style={{ padding: '6px 4px 0' }}>复合导航栏</div>
            <NavBar
              title="标题"
              right={
                <button type="button" className="sora-navbar__icon-btn" aria-label="收藏">
                  <Star2Icon size={18} />
                </button>
              }
              bottom={
                <Tabs
                  variant="line"
                  value={navSubTab}
                  onChange={setNavSubTab}
                  options={[
                    { value: 'sub', label: '订阅' },
                    { value: 'rec', label: '推荐' },
                  ]}
                />
              }
            />
            <NavBar
              title="标题"
              leftIcon="none"
              right={
                <button type="button" className="sora-navbar__icon-btn" aria-label="收藏">
                  <Star2Icon size={18} />
                </button>
              }
              bottom={
                <div style={{ paddingTop: 8 }}>
                  <SearchBar
                    value={navSearch}
                    onChange={setNavSearch}
                    icon={<SearchIcon size={15} />}
                    placeholder="请输入搜索文案"
                  />
                </div>
              }
            />
          </div>
        );

      case 'tabbar':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Card style={{ padding: 0, overflow: 'hidden' }}>
              <div className="sim-label" style={{ padding: '12px 14px 8px' }}>App 标签栏（4 项线框/实心切换）</div>
              <TabBar
                value={appTabBar}
                onChange={setAppTabBar}
                items={[
                  { key: 'home', label: '首页', icon: <Home2Icon size={20} />, activeIcon: <HomeIcon size={20} /> },
                  { key: 'discover', label: '发现', icon: <SearchIcon size={20} />, badge: true },
                  { key: 'fav', label: '收藏', icon: <HeartIcon size={20} />, activeIcon: <HeartFillIcon size={20} /> },
                  { key: 'mine', label: '我的', icon: <UserIcon size={20} />, activeIcon: <UserCircleIcon size={20} /> },
                ]}
              />
            </Card>

            <Card style={{ padding: 0, overflow: 'hidden' }}>
              <div className="sim-label" style={{ padding: '12px 14px 8px' }}>自定义样式（5 项 + 角标）</div>
              <TabBar
                value={customTabBar}
                onChange={setCustomTabBar}
                items={[
                  { key: 'home', label: '首页', icon: <Home2Icon size={20} />, activeIcon: <HomeIcon size={20} /> },
                  { key: 'community', label: '社区', icon: <Star2Icon size={20} />, badge: 8 },
                  { key: 'search', label: '搜索', icon: <SearchIcon size={20} /> },
                  { key: 'vip', label: '会员', icon: <VipIcon size={20} /> },
                  { key: 'mine', label: '我的', icon: <UserIcon size={20} />, activeIcon: <UserCircleIcon size={20} /> },
                ]}
              />
            </Card>
          </div>
        );

      case 'tabs':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="sim-label" style={{ padding: '0 4px' }}>导航标签栏（3 种激活态）</div>
            {(['brand', 'bold', 'accent'] as const).map((tone) => (
              <Tabs
                key={tone}
                variant="nav"
                activeTone={tone}
                value={navTabsVal}
                onChange={setNavTabsVal}
                left={<Avatar name="S" size="sm" />}
                right={<Star2Icon size={18} color="var(--sora-text-secondary)" />}
                options={[
                  { value: 'sub', label: '订阅' },
                  { value: 'rec', label: '推荐' },
                  { value: 'com', label: '社区' },
                ]}
              />
            ))}

            <div className="sim-label" style={{ padding: '6px 4px 0' }}>顶部标签栏（3 项 / 4 项 / 横向滚动）</div>
            <Card style={{ padding: 0, overflow: 'hidden' }}>
              <NavBar
                title="标题"
                bordered={false}
                right={<Star2Icon size={18} />}
              />
              <Tabs
                variant="line"
                value={lineTab3}
                onChange={setLineTab3}
                options={[
                  { value: 't1', label: '标签页一' },
                  { value: 't2', label: '标签页二' },
                  { value: 't3', label: '标签页三' },
                ]}
              />
            </Card>

            <Card style={{ padding: 0, overflow: 'hidden' }}>
              <NavBar
                title="标题"
                bordered={false}
                right={<Star2Icon size={18} />}
              />
              <Tabs
                variant="line"
                value={lineTab4}
                onChange={setLineTab4}
                options={[
                  { value: 't1', label: '标签页一' },
                  { value: 't2', label: '标签页二' },
                  { value: 't3', label: '标签页三' },
                  { value: 't4', label: '标签页四' },
                ]}
              />
            </Card>

            <Card style={{ padding: 0, overflow: 'hidden' }}>
              <NavBar
                title="标题"
                bordered={false}
                right={<Star2Icon size={18} />}
              />
              <Tabs
                variant="line"
                scrollable
                value={lineTabScroll}
                onChange={setLineTabScroll}
                options={[
                  { value: 't1', label: '标签页一' },
                  { value: 't2', label: '标签页二' },
                  { value: 't3', label: '标签页三' },
                  { value: 't4', label: '标签页四' },
                  { value: 't5', label: '标签页五' },
                  { value: 't6', label: '标签页六' },
                ]}
              />
            </Card>

            <div className="sim-label" style={{ padding: '6px 4px 0' }}>分段选项卡</div>
            <Tabs
              variant="segmented"
              value={tab}
              onChange={setTab}
              options={[
                { value: 'all', label: '全部' },
                { value: 'active', label: '进行中' },
                { value: 'done', label: '已完成' },
              ]}
            />
          </div>
        );

      case 'radio':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="sim-label">基础单选 / 禁用项</div>
              <RadioGroup
                value={radio}
                onChange={setRadio}
                options={[
                  { value: 'react', label: '单选一（已选中）' },
                  { value: 'vue', label: '单选二' },
                  { value: 'disabled', label: '禁用单选', disabled: true },
                ]}
              />
            </Card>

            <Card style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div className="sim-label">右侧勾选单选（列表态）</div>
              <RadioGroup
                variant="check"
                value={radioCheck}
                onChange={setRadioCheck}
                options={[
                  { value: 'r1', label: '单选选项 A' },
                  { value: 'r2', label: '单选选项 B' },
                  { value: 'r3', label: '单选选项 C' },
                ]}
              />
            </Card>
          </div>
        );

      case 'checkbox':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="sim-label">左侧多选（圆形）</div>
              <Checkbox checked={ck1} onChange={setCk1} shape="round" label="多选一" />
              <Checkbox checked={ck2} onChange={setCk2} shape="round" label="多选二" />
            </Card>

            <Card style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="sim-label">右侧多选</div>
              <Checkbox checked={ck1} onChange={setCk1} placement="right" label="右侧多选一" />
              <Checkbox checked={ck3} onChange={setCk3} placement="right" label="右侧多选二" />
            </Card>

            <Card style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="sim-label">方形多选与禁用态</div>
              <Checkbox checked={ck3} onChange={setCk3} shape="square" label="自定义方形多选" />
              <Checkbox checked disabled onChange={() => {}} shape="round" label="已选禁用" />
              <Checkbox checked={false} disabled onChange={() => {}} shape="round" label="未选禁用" />
            </Card>
          </div>
        );

      case 'switch':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <List>
              <ListItem title="关闭状态" arrow={false} extra={<Switch checked={sw2} onChange={setSw2} aria-label="关" />} />
              <ListItem title="开启状态" arrow={false} extra={<Switch checked={sw1} onChange={setSw1} aria-label="开" />} />
              <ListItem title="关闭禁用" arrow={false} extra={<Switch checked={false} disabled onChange={() => {}} aria-label="关禁用" />} />
              <ListItem title="开启禁用" arrow={false} extra={<Switch checked disabled onChange={() => {}} aria-label="开禁用" />} />
            </List>
            <List>
              <ListItem
                title="自定义颜色（品牌绿）"
                arrow={false}
                extra={<Switch checked={swGreen} onChange={setSwGreen} color="#1FCCAA" aria-label="自定义颜色" />}
              />
              <ListItem
                title="加载状态"
                arrow={false}
                extra={<Switch checked loading onChange={() => {}} aria-label="加载中" />}
              />
            </List>
          </div>
        );

      case 'input':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card style={{ padding: '4px 14px' }}>
              <div className="sim-label" style={{ paddingTop: 8 }}>基础样式 & 必填/字数/报错</div>
              <Input layout="horizontal" label="标题文字" value={inBasic} onChange={setInBasic} placeholder="请输入内容" />
              <Input
                layout="horizontal"
                label="验证码"
                value={inCode}
                onChange={setInCode}
                placeholder="请输入验证码"
                suffix={
                  <button
                    type="button"
                    style={{ border: 'none', background: 'transparent', color: 'var(--sora-color-primary)', fontSize: 12, cursor: 'pointer', flexShrink: 0 }}
                    onClick={() => triggerToast('info', '验证码已发送')}
                  >
                    获取验证码
                  </button>
                }
              />
              <Input layout="horizontal" label="必填项" required value={nameVal} onChange={setNameVal} placeholder="请输入内容" />
              <Input layout="horizontal" label="字数限制" value={inCount} onChange={setInCount} maxLength={20} showCount />
              <Input
                layout="horizontal"
                label="带图标"
                value=""
                onChange={() => {}}
                placeholder="右侧附说明图标"
                suffix={<QuestionCircleIcon size={16} color="var(--sora-text-tertiary)" />}
              />
              <Input layout="horizontal" label="错误提示" required value={errVal} onChange={setErrVal} error="请输入正确的格式内容" />
            </Card>

            <Card style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="sim-label">上下布局 & 无标题</div>
              <Input label="上下布局标题" value={nameVal} onChange={setNameVal} placeholder="请输入内容" />
              <Input value={searchVal} onChange={setSearchVal} placeholder="无标题纯输入框" />
            </Card>

            <Card style={{ padding: '4px 14px' }}>
              <div className="sim-label" style={{ paddingTop: 8 }}>特殊格式（单位 / 手机号 / 银行卡）</div>
              <Input layout="horizontal" label="价格" value={inPrice} onChange={setInPrice} unit="元" />
              <Input layout="horizontal" label="重量" value={inWeight} onChange={setInWeight} unit="g" />
              <Input layout="horizontal" label="手机号" value={inPhone} onChange={setInPhone} />
              <Input layout="horizontal" label="银行卡号" value={inCard} onChange={setInCard} />
            </Card>
          </div>
        );

      case 'textarea':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card>
              <div className="sim-label">基础样式（带字数计数）</div>
              <Textarea label="标题文字" value={bioVal} onChange={setBioVal} maxLength={100} placeholder="请输入内容" />
            </Card>
            <Card>
              <div className="sim-label">禁用状态</div>
              <Textarea label="标题文字" value="当前文本域处于禁用只读状态" onChange={() => {}} maxLength={100} disabled />
            </Card>
            <Card>
              <div className="sim-label">错误提示态</div>
              <Textarea label="标题文字" value="" onChange={() => {}} maxLength={100} error="内容不能为空，请补充说明" placeholder="请输入说明文字" />
            </Card>
          </div>
        );

      case 'slider':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span className="sim-label" style={{ margin: 0 }}>基础样式（单滑块）</span>
                <span className="typo-mono">{slider}%</span>
              </div>
              <Slider value={slider} onChange={setSlider} />
            </Card>
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span className="sim-label" style={{ margin: 0 }}>区间样式（双滑块）</span>
                <span className="typo-mono">{sliderRange[0]} ~ {sliderRange[1]}</span>
              </div>
              <Slider
                range
                value={0}
                onChange={() => {}}
                rangeValue={sliderRange}
                onRangeChange={setSliderRange}
              />
            </Card>
          </div>
        );

      case 'stepper':
        return (
          <List>
            <ListItem title="标题文字" arrow={false} extra={<Stepper value={qty} onChange={setQty} min={1} max={10} />} />
            <ListItem title="标题文字（单位）" arrow={false} extra={<Stepper value={qtyUnit} onChange={setQtyUnit} min={0} max={99} />} />
            <ListItem title="禁用状态" arrow={false} extra={<Stepper value={1} onChange={() => {}} disabled />} />
          </List>
        );

      case 'rate':
        return (
          <List>
            <ListItem title="基础评分" arrow={false} extra={<Rate size={18} value={rate} onChange={setRate} />} />
            <ListItem title="只读评分" arrow={false} extra={<Rate size={18} value={4} readOnly />} />
            <ListItem
              title="文字评价"
              arrow={false}
              extra={
                <Rate
                  size={18}
                  value={rateText}
                  onChange={setRateText}
                  extra={['极差', '较差', '一般', '满意', '非常满意'][rateText - 1]}
                />
              }
            />
            <ListItem
              title="分值提示"
              arrow={false}
              extra={<Rate size={18} value={rateText} onChange={setRateText} extra={`${rateText} 分`} />}
            />
          </List>
        );

      case 'list':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="sim-label" style={{ padding: '0 4px' }}>普通列表 & 辅助信息</div>
            <List>
              <ListItem title="单行标题" />
              <ListItem title="带辅助信息" extra="辅助信息" arrow={false} />
              <ListItem title="辅助信息 + 跳转" extra="去查看" />
            </List>

            <div className="sim-label" style={{ padding: '4px 4px 0' }}>图标列表 & 头像列表</div>
            <List>
              <ListItem title="图标列表项" icon={<Star2Icon size={18} color="var(--sora-color-primary)" />} />
              <ListItem title="系统设置" icon={<SettingsIcon size={18} color="var(--sora-text-secondary)" />} arrow={false} />
              <ListItem title="林清禾" icon={<Avatar name="林" size="sm" shape="circle" color="#3072F6" />} extra="在线" />
              <ListItem title="设计系统小组" icon={<Avatar name="S" size="sm" shape="rounded" color="#1FCCAA" />} />
            </List>

            <div className="sim-label" style={{ padding: '4px 4px 0' }}>多行列表</div>
            <List>
              <ListItem
                title="多行标题"
                description="这里是副标题描述文案，用于补充说明核心信息"
              />
              <ListItem
                title="带图标多行"
                description="支持图标与双行文字顶部对齐"
                icon={<Star2Icon size={18} color="var(--sora-color-warning)" />}
              />
              <ListItem
                title="带头像多行"
                description="昨天 18:20 · 更新了组件库规范文档"
                icon={<Avatar name="陈" size="md" shape="rounded" color="#FF8201" />}
              />
            </List>
          </div>
        );

      case 'avatar':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card>
              <div className="sim-label">方形圆角 & 圆形 & 默认占位</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                <Avatar name="林" size="lg" shape="rounded" color="#3072F6" />
                <Avatar name="陈" size="lg" shape="circle" color="#1FCCAA" />
                <Avatar size="lg" shape="rounded" />
              </div>
              <div className="sim-label">5 档尺寸（XS / SM / MD / LG / XL）</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Avatar name="S" size="xs" shape="rounded" color="#3072F6" />
                <Avatar name="S" size="sm" shape="rounded" color="#3072F6" />
                <Avatar name="S" size="md" shape="rounded" color="#3072F6" />
                <Avatar name="S" size="lg" shape="rounded" color="#3072F6" />
                <Avatar name="S" size="xl" shape="rounded" color="#3072F6" />
              </div>
            </Card>

            <div className="sim-label" style={{ padding: '2px 4px 0' }}>卡片中的应用（方形头像组合）</div>
            <Card style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <Avatar name="林" size="xl" shape="rounded" color="#3072F6" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>林清禾</span>
                  <Tag tone="brand" variant="soft">资深交互</Tag>
                </div>
                <div style={{ fontSize: 12, color: 'var(--sora-text-secondary)', lineHeight: 1.5 }}>
                  专注移动端设计系统与组件规范，主导多套跨端 Design Tokens 落地。
                </div>
              </div>
            </Card>

            <Card
              style={{
                display: 'flex',
                gap: 12,
                alignItems: 'center',
                background: 'var(--sora-color-primary)',
                color: '#ffffff',
              }}
            >
              <Avatar name="陈" size="lg" shape="rounded" color="rgba(255,255,255,0.22)" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>陈屿 · 品牌高亮卡</div>
                <div style={{ fontSize: 12, opacity: 0.85, marginTop: 2 }}>
                  前端架构师 · React / TypeScript
                </div>
              </div>
              <Button size="sm" pill variant="secondary">关注</Button>
            </Card>
          </div>
        );

      case 'badge':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card>
              <div className="sim-label">图标角标（红点 / 数字 / 文案）</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18, padding: '8px 4px' }}>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <Badge dot><Home2Icon size={24} /></Badge>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <Badge count={8}><Star2Icon size={24} /></Badge>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <Badge count="99+"><SettingsIcon size={24} /></Badge>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <Badge count="NEW"><VipIcon size={24} /></Badge>
                </div>
              </div>
            </Card>

            <List>
              <ListItem title="红点提示列表" extra={<Badge dot />} />
              <ListItem title="未读消息" extra={<Badge count={6} />} />
              <ListItem title="活动通知" extra={<Badge count="99+" />} />
            </List>

            <Card>
              <div className="sim-label">行内语义徽章</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <Badge tone="brand">Brand</Badge>
                <Badge tone="success">Success</Badge>
                <Badge tone="warning">Warning</Badge>
                <Badge tone="danger">Danger</Badge>
                <Badge tone="neutral">Neutral</Badge>
              </div>
            </Card>
          </div>
        );

      case 'card':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="sim-label" style={{ padding: '0 4px' }}>功能引导卡</div>
            <Card style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>设计规范走查</div>
                <div style={{ fontSize: 12, color: 'var(--sora-text-secondary)', lineHeight: 1.5, marginBottom: 10 }}>
                  一键核对页面间距、字号层级与色彩对比度。
                </div>
                <Button size="sm" pill variant="primary">去检查</Button>
              </div>
              <img src="illustrations/dialog-bell.svg" alt="" width={56} height={56} style={{ flexShrink: 0 }} />
            </Card>

            <div className="sim-label" style={{ padding: '2px 4px 0' }}>状态居中卡</div>
            <Card style={{ padding: '4px 12px' }}>
              <Result
                illustration="result-packing"
                title="包裹正在打包中"
                description="预计今日 18:00 前完成揽收并更新物流"
              />
            </Card>

            <div className="sim-label" style={{ padding: '2px 4px 0' }}>人物资料卡</div>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Avatar name="陆" size="lg" shape="rounded" color="#3072F6" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 15, fontWeight: 600 }}>陆知行</span>
                    <Tag tone="success" variant="soft">开源作者</Tag>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--sora-text-tertiary)', marginTop: 2 }}>
                    设计工程 · 杭州 · 已维护 12 个组件包
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingTop: 10,
                  borderTop: '1px solid var(--sora-border-subtle)',
                  fontSize: 12,
                  color: 'var(--sora-text-secondary)',
                }}
              >
                <span>作品集评分 <strong style={{ color: 'var(--sora-color-warning)' }}>4.9</strong></span>
                <span>累计下载 <strong style={{ color: 'var(--sora-color-primary)' }}>12.4k</strong></span>
              </div>
            </Card>

            <div className="sim-label" style={{ padding: '2px 4px 0' }}>信息明细汇总卡</div>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>订单明细</div>
              {[
                ['订单编号', '202612100849'],
                ['创建时间', '2026-12-10 18:20'],
                ['商品总额', '¥299.00'],
                ['优惠抵扣', '-¥30.00', 'var(--sora-color-warning)'],
                ['实付金额', '¥269.00', 'var(--sora-color-primary)'],
              ].map(([k, v, color]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span style={{ color: 'var(--sora-text-tertiary)' }}>{k}</span>
                  <span className="typo-mono" style={{ color: color ?? 'var(--sora-text-primary)', fontWeight: color ? 600 : 400 }}>
                    {v}
                  </span>
                </div>
              ))}
            </Card>
          </div>
        );

      case 'notice':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <NoticeBar tone="warning" showIcon={false} align="center">
              通知栏，这是一条居中通知
            </NoticeBar>
            <NoticeBar tone="warning" showIcon={false}>
              通知栏，这是一条左对齐通知
            </NoticeBar>
            <NoticeBar tone="warning" arrow>
              带右箭头的跳转通知栏
            </NoticeBar>
            {showNotice ? (
              <NoticeBar tone="warning" closable onClose={() => setShowNotice(false)}>
                这是一条可关闭的提醒通告栏
              </NoticeBar>
            ) : (
              <Button variant="outline" size="sm" onClick={() => setShowNotice(true)}>
                恢复可关闭通告栏
              </Button>
            )}
            <NoticeBar
              tone="warning"
              action={
                <Button size="sm" pill variant="primary" style={{ height: 24, padding: '0 10px', fontSize: 11 }}>
                  去查看
                </Button>
              }
            >
              带右侧操作按钮的通知
            </NoticeBar>
            <NoticeBar tone="warning" wrap>
              多行换行通告栏：当通知文案较长时，开启 wrap 属性自动折行完整展示所有内容。
            </NoticeBar>
            <NoticeBar tone="brand">品牌色：Sora UI v0.1 现已支持暗黑模式变量。</NoticeBar>
            <NoticeBar tone="success">成功色：图标包 200 枚矢量图标同步完成。</NoticeBar>
            <NoticeBar tone="danger">错误色：当前网络不稳定，请稍后重试。</NoticeBar>
          </div>
        );

      case 'tag':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="sim-label">4 色 × 3 形态（实底 / 浅底 / 描边）</div>
              {(['brand', 'success', 'warning', 'danger'] as const).map((tone) => (
                <div key={tone} style={{ display: 'flex', gap: 8 }}>
                  <Tag tone={tone} variant="solid">实底标签</Tag>
                  <Tag tone={tone} variant="soft">浅底标签</Tag>
                  <Tag tone={tone} variant="outline">描边标签</Tag>
                </div>
              ))}
            </Card>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="sim-label">可关闭标签</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {tags.map((t) => (
                  <Tag
                    key={t}
                    tone="brand"
                    variant="outline"
                    closable
                    onClose={() => setTags((p) => p.filter((x) => x !== t))}
                  >
                    {t}
                  </Tag>
                ))}
                {tags.length === 0 && (
                  <Button size="sm" variant="outline" onClick={() => setTags(['移动端', '开源', 'React'])}>
                    恢复标签
                  </Button>
                )}
              </div>
            </Card>
          </div>
        );

      case 'steps':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="sim-label">横向默认步骤条</div>
              <Steps
                current={stepCur}
                items={[
                  { title: '设计令牌', description: 'Tokens' },
                  { title: '接入组件', description: 'React' },
                  { title: '发布上线', description: 'Deploy' },
                ]}
              />
              <div style={{ display: 'flex', gap: 8 }}>
                <Button size="sm" variant="outline" onClick={() => setStepCur((v) => Math.max(0, v - 1))}>
                  上一步
                </Button>
                <Button size="sm" variant="primary" onClick={() => setStepCur((v) => Math.min(3, v + 1))}>
                  下一步
                </Button>
              </div>
            </Card>

            <Card style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="sim-label">错误样式</div>
              <Steps
                current={1}
                status="error"
                items={[
                  { title: '已完成' },
                  { title: '校验失败' },
                  { title: '未进行' },
                ]}
              />
            </Card>

            <Card style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="sim-label">竖向步骤条</div>
              <Steps
                direction="vertical"
                current={1}
                items={[
                  { title: '步骤一', description: '已完成需求评审与视觉规范定义' },
                  { title: '步骤二', description: '正在进行移动端组件开发与联调' },
                  { title: '步骤三', description: '等待发布至开源仓库与文档站' },
                ]}
              />
            </Card>
          </div>
        );

      case 'dialog':
        return (
          <Card style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="sim-label">5 种常见弹窗变体</div>
            <Button variant="primary" block onClick={() => { setDialogMode('confirm'); setDialogOpen(true); }}>
              双按钮确认弹窗
            </Button>
            <Button variant="outline" block onClick={() => { setDialogMode('illus'); setDialogOpen(true); }}>
              顶部插画 + 蓝色主按钮
            </Button>
            <Button variant="outline" block onClick={() => { setDialogMode('input'); setDialogOpen(true); }}>
              带输入框弹窗
            </Button>
            <Button variant="outline" block onClick={() => { setDialogMode('vertical'); setDialogOpen(true); }}>
              竖排多操作弹窗
            </Button>
            <Button variant="outline" block onClick={() => { setDialogMode('danger'); setDialogOpen(true); }}>
              危险删除确认
            </Button>
          </Card>
        );

      case 'sheet':
        return (
          <Card style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="sim-label">动作面板变体</div>
            <Button variant="primary" block onClick={() => { setSheetIconMode(false); setSheetOpen(true); }}>
              标准列表 + 状态项
            </Button>
            <Button variant="outline" block onClick={() => { setSheetIconMode(true); setSheetOpen(true); }}>
              带图标选项列表
            </Button>
          </Card>
        );

      case 'share':
        return (
          <Card style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="sim-label">4 列宫格分享面板</div>
            <Button variant="primary" block onClick={() => setShareOpen(true)}>
              打开 ShareSheet 分享面板
            </Button>
          </Card>
        );

      case 'toast':
        return (
          <>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="sim-label">横向轻提示</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <Button size="sm" variant="secondary" onClick={() => triggerToast('info', '纯文字单行提示')}>纯文字</Button>
                <Button size="sm" variant="secondary" onClick={() => triggerToast('success', '保存成功')}>成功</Button>
                <Button size="sm" variant="outline" onClick={() => triggerToast('warning', '请检查输入')}>警告</Button>
                <Button size="sm" variant="outline" onClick={() => triggerToast('danger', '请求失败')}>失败</Button>
              </div>
            </Card>
            <Card style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="sim-label">纵向方块 HUD</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <Button size="sm" variant="primary" onClick={() => triggerToast('success', '提交成功', 'vertical')}>成功 HUD</Button>
                <Button size="sm" variant="outline" onClick={() => triggerToast('warning', '警示提醒', 'vertical')}>警告 HUD</Button>
                <Button size="sm" variant="outline" onClick={() => triggerToast('danger', '操作失败', 'vertical')}>错误 HUD</Button>
                <Button size="sm" variant="outline" onClick={() => triggerToast('loading', '加载中...', 'vertical')}>加载 HUD</Button>
              </div>
            </Card>
          </>
        );

      case 'result':
        return (
          <Card>
            <Result
              illustration={resultIllus}
              action={
                <Button size="sm" pill variant="primary" onClick={() => triggerToast('success', '已确认结果')}>
                  我知道了
                </Button>
              }
            />
          </Card>
        );

      case 'empty':
        return (
          <Card>
            <Empty
              variant={emptyVariant}
              action={
                <Button size="sm" pill variant="secondary" onClick={() => triggerToast('info', '已触发空状态引导操作')}>
                  刷新 / 新建
                </Button>
              }
            />
          </Card>
        );
    }
  };

  return (
    <div className="comp-workbench">
      {/* Left 6-category component sidebar */}
      <nav className="comp-sidebar" aria-label="组件分类目录">
        {GROUPS.map((g) => (
          <div key={g.key} className="comp-sidebar__group">
            <div className="comp-sidebar__title">
              <span>{g.key}</span>
              <span className="comp-sidebar__count">{g.items.length}</span>
            </div>
            {g.items.map((id) => (
              <button
                key={id}
                type="button"
                className={`comp-sidebar__item ${active === id ? 'is-active' : ''}`}
                onClick={() => setActive(id)}
              >
                {DOCS[id].title}
              </button>
            ))}
          </div>
        ))}
      </nav>

      {/* Middle spec, code & props */}
      <div className="comp-content">
        <div className="comp-meta-tag">{doc.group} · {doc.subtitle}</div>
        <h2 className="comp-title">{doc.title}</h2>
        <p className="comp-desc">{doc.desc}</p>

        <div className="comp-block-head">
          <span>示例代码</span>
          <button
            type="button"
            className="comp-copy-btn"
            onClick={() => onCopy(doc.code, `${doc.title} 代码`)}
          >
            复制代码
          </button>
        </div>
        <pre className="code-block">{doc.code}</pre>

        <div className="comp-block-head" style={{ marginTop: 28 }}>
          <span>API / Props</span>
        </div>
        <div className="comp-props-table">
          <div className="comp-props-row is-head">
            <span>属性</span>
            <span>说明</span>
            <span>类型</span>
            <span>默认</span>
          </div>
          {doc.props.map((p) => (
            <div key={p.name} className="comp-props-row">
              <span className="typo-mono" style={{ color: 'var(--sora-color-primary)', fontWeight: 500 }}>{p.name}</span>
              <span>{p.desc}</span>
              <span className="typo-mono">{p.type}</span>
              <span className="typo-mono">{p.def ?? '-'}</span>
            </div>
          ))}
        </div>

        {active === 'result' && (
          <div style={{ marginTop: 28 }}>
            <div className="comp-block-head">
              <span>内置 11 套状态与结果插画（点击在右侧预览）</span>
            </div>
            <div className="empty-gallery">
              {(Object.keys(RESULT_DEFAULTS) as ResultIllustration[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`empty-gallery__tile ${resultIllus === key ? 'is-active' : ''}`}
                  onClick={() => setResultIllus(key)}
                >
                  <img src={`illustrations/${key}.svg`} alt={RESULT_DEFAULTS[key].title} width={68} height={68} />
                  <span className="empty-gallery__title">{RESULT_DEFAULTS[key].title}</span>
                  <span className="typo-mono">{key.replace(/^(result|dialog)-/, '')}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {active === 'empty' && (
          <div style={{ marginTop: 28 }}>
            <div className="comp-block-head">
              <span>内置 20 套通用缺省插画（点击在右侧预览）</span>
            </div>
            <div className="empty-gallery">
              {(Object.keys(EMPTY_DEFAULTS) as EmptyVariant[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`empty-gallery__tile ${emptyVariant === key ? 'is-active' : ''}`}
                  onClick={() => setEmptyVariant(key)}
                >
                  <img src={`empty-states/${key}.svg`} alt={EMPTY_DEFAULTS[key].title} width={72} height={72} />
                  <span className="empty-gallery__title">{EMPTY_DEFAULTS[key].title}</span>
                  <span className="typo-mono">{key}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right sticky interactive mobile simulator */}
      <div className="phone-frame" style={{ position: 'sticky' }}>
        <div className="phone-status">
          <span>9:41</span>
          <span className="phone-status__icons" aria-hidden="true">
            <svg width="15" height="10" viewBox="0 0 15 10" fill="currentColor">
              <rect x="0" y="6" width="2.2" height="4" rx="0.6" />
              <rect x="3.5" y="4" width="2.2" height="6" rx="0.6" />
              <rect x="7" y="2" width="2.2" height="8" rx="0.6" />
              <rect x="10.5" y="0" width="2.2" height="10" rx="0.6" />
            </svg>
            <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
              <rect x="0.6" y="0.6" width="16.8" height="8.8" rx="2.2" stroke="currentColor" strokeWidth="1.2" />
              <rect x="2.2" y="2.2" width="12.6" height="5.6" rx="1" fill="currentColor" />
              <rect x="18.2" y="3.2" width="1.6" height="3.6" rx="0.6" fill="currentColor" />
            </svg>
          </span>
        </div>
        {active !== 'navbar' && (
          <div className="sora-navbar">
            <ChevronLeftIcon size={20} />
            <span className="sora-navbar__title">{doc.title.split(' ')[0]}</span>
            <MoreIcon size={20} />
          </div>
        )}

        <div className="phone-body">{renderSimulatorBody()}</div>

        {active !== 'tabbar' && (
          <div className="sora-tabbar">
            {[
              { id: 'home', label: '首页', Icon: Home2Icon },
              { id: 'notify', label: '动态', Icon: AlertIcon },
              { id: 'settings', label: '设置', Icon: SettingsIcon },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                className={`sora-tabbar__item ${tabBar === id ? 'sora-tabbar__item--active' : ''}`}
                onClick={() => setTabBar(id)}
              >
                <Icon size={20} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Contained overlays inside phone viewport */}
        <Dialog
          open={dialogOpen}
          contained
          illustrationSrc={dialogMode === 'illus' ? 'illustrations/dialog-success.svg' : undefined}
          title={
            dialogMode === 'danger'
              ? '确认删除？'
              : dialogMode === 'input'
                ? '重命名组件'
                : dialogMode === 'illus'
                  ? '提交成功'
                  : '对话框标题'
          }
          content={
            dialogMode === 'danger'
              ? '删除后数据将无法恢复，是否继续？'
              : dialogMode === 'input'
                ? undefined
                : '于是大地超越自身，继续生长，仿佛将包容整个天空。'
          }
          inputPlaceholder={dialogMode === 'input' ? '请输入新名称' : undefined}
          inputValue={dialogInput}
          onInputChange={setDialogInput}
          buttonLayout={dialogMode === 'illus' ? 'cta' : dialogMode === 'vertical' ? 'vertical' : 'horizontal'}
          extraActionText={dialogMode === 'vertical' ? '查看更多操作' : undefined}
          cancelText={dialogMode === 'illus' ? '暂不查看' : '取消'}
          confirmText={dialogMode === 'danger' ? '删除' : '确定'}
          danger={dialogMode === 'danger'}
          onCancel={() => setDialogOpen(false)}
          onExtraAction={() => {
            setDialogOpen(false);
            triggerToast('info', '已进入更多操作');
          }}
          onConfirm={() => {
            setDialogOpen(false);
            triggerToast('success', dialogMode === 'danger' ? '已删除' : '已确认');
          }}
        />
        <ActionSheet
          open={sheetOpen}
          contained
          title={sheetIconMode ? '快捷入口' : '选择操作'}
          actions={
            sheetIconMode
              ? [
                  { key: 'like', label: '喜欢', icon: <HeartIcon size={18} /> },
                  { key: 'fav', label: '收藏', icon: <Star2Icon size={18} /> },
                  { key: 'search', label: '搜索内容', icon: <SearchIcon size={18} /> },
                  { key: 'settings', label: '偏好设置', icon: <SettingsIcon size={18} /> },
                ]
              : [
                  { key: 'copy', label: '正常选项', description: '写入剪贴板' },
                  { key: 'disabled', label: '禁用选项', disabled: true },
                  { key: 'delete', label: '危险删除', danger: true },
                ]
          }
          onSelect={(k) => triggerToast('info', `已选择：${k}`)}
          onClose={() => setSheetOpen(false)}
        />
        <ShareSheet
          open={shareOpen}
          contained
          title="分享到"
          options={[
            { key: 'home', label: '微信好友', icon: <Home2Icon size={20} color="#14A387" />, bg: '#EBFFFB' },
            { key: 'star', label: '朋友圈', icon: <Star2Icon size={20} color="#3072F6" />, bg: '#EAF0FE' },
            { key: 'heart', label: '收藏夹', icon: <HeartIcon size={20} color="#FF4E3A" />, bg: '#FFF1F0' },
            { key: 'add', label: '复制链接', icon: <AddIcon size={20} color="#FF8201" />, bg: '#FFF2E6' },
            { key: 'search', label: '生成海报', icon: <SearchIcon size={20} /> },
            { key: 'settings', label: '更多设置', icon: <SettingsIcon size={20} /> },
          ]}
          onSelect={(k) => triggerToast('success', `已分享：${k}`)}
          onClose={() => setShareOpen(false)}
        />
        <Toast open={toastState.open} contained type={toastState.type} layout={toastState.layout} message={toastState.msg} />
        <Overlay open={overlayOpen} contained opacity={overlayOpacity} onClick={() => setOverlayOpen(false)}>
          <Card style={{ width: 220, textAlign: 'center' }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>Overlay · {overlayOpacity}</div>
            <div style={{ fontSize: 12, color: 'var(--sora-text-secondary)', marginBottom: 12 }}>点击任意遮罩区域关闭</div>
            <Button size="sm" onClick={() => setOverlayOpen(false)}>关闭</Button>
          </Card>
        </Overlay>
        <Cascader
          open={cascaderOpen}
          contained
          value={cascaderVal}
          options={[
            {
              value: 'bj',
              label: '北京',
              children: [
                { value: 'hd', label: '海淀区' },
                { value: 'cy', label: '朝阳区' },
                { value: 'xc', label: '西城区' },
              ],
            },
            {
              value: 'sh',
              label: '上海',
              children: [
                { value: 'ja', label: '静安区' },
                { value: 'xh', label: '徐汇区' },
                { value: 'pd', label: '浦东新区' },
              ],
            },
            {
              value: 'zj',
              label: '浙江',
              children: [
                { value: 'hz', label: '杭州市' },
                { value: 'nb', label: '宁波市' },
              ],
            },
          ]}
          onChange={(path, labels) => {
            setCascaderVal(path);
            setCascaderLabel(labels.join(' / '));
          }}
          onClose={() => setCascaderOpen(false)}
        />
        <Picker
          open={pickerOpen}
          contained
          title="选择城市"
          value={pickerVal}
          options={[
            { value: 'beijing', label: '北京' },
            { value: 'shanghai', label: '上海' },
            { value: 'hangzhou', label: '杭州' },
            { value: 'shenzhen', label: '深圳' },
          ]}
          onConfirm={setPickerVal}
          onClose={() => setPickerOpen(false)}
        />
        <DatePicker
          open={dateOpen}
          contained
          value={dateVal}
          onConfirm={setDateVal}
          onClose={() => setDateOpen(false)}
        />
      </div>
    </div>
  );
};
