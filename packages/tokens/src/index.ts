export interface ColorStep {
  step: number;
  name: string;
  hex: string;
  token: string;
  isBase?: boolean;
}

export interface ColorPalette {
  id: string;
  label: string;
  role: string;
  hue: number;
  perceptualLBefore: number;
  perceptualLAfter: number;
  steps: ColorStep[];
}

export const colorPalettes: ColorPalette[] = [
  {
    id: 'brand',
    label: 'Brand Blue',
    role: 'Primary / 品牌主色',
    hue: 220,
    perceptualLBefore: 49,
    perceptualLAfter: 49,
    steps: [
      { step: 1, name: 'Brand1', hex: '#EAF0FE', token: '--sora-brand-1' },
      { step: 2, name: 'Brand2', hex: '#D4E1FC', token: '--sora-brand-2' },
      { step: 3, name: 'Brand3', hex: '#AAC4FA', token: '--sora-brand-3' },
      { step: 4, name: 'Brand4', hex: '#81A8F7', token: '--sora-brand-4' },
      { step: 5, name: 'Brand5', hex: '#588CF5', token: '--sora-brand-5' },
      { step: 6, name: 'Brand6', hex: '#3072F6', token: '--sora-brand-6', isBase: true },
      { step: 7, name: 'Brand7', hex: '#215ACC', token: '--sora-brand-7' },
      { step: 8, name: 'Brand8', hex: '#123F99', token: '--sora-brand-8' },
      { step: 9, name: 'Brand9', hex: '#082766', token: '--sora-brand-9' },
    ],
  },
  {
    id: 'green',
    label: 'Mint Green',
    role: 'Success / 邻近色 (-60°)',
    hue: 168,
    perceptualLBefore: 71,
    perceptualLAfter: 58,
    steps: [
      { step: 1, name: 'Green1', hex: '#EBFFFB', token: '--sora-green-1' },
      { step: 2, name: 'Green2', hex: '#CBF5ED', token: '--sora-green-2' },
      { step: 3, name: 'Green3', hex: '#9BEBDB', token: '--sora-green-3' },
      { step: 4, name: 'Green4', hex: '#6EE0CA', token: '--sora-green-4' },
      { step: 5, name: 'Green5', hex: '#45D6BA', token: '--sora-green-5' },
      { step: 6, name: 'Green6', hex: '#1FCCAA', token: '--sora-green-6', isBase: true },
      { step: 7, name: 'Green7', hex: '#14A387', token: '--sora-green-7' },
      { step: 8, name: 'Green8', hex: '#0B7A65', token: '--sora-green-8' },
      { step: 9, name: 'Green9', hex: '#055243', token: '--sora-green-9' },
    ],
  },
  {
    id: 'red',
    label: 'Coral Red',
    role: 'Danger / 对比色 (+120°)',
    hue: 6,
    perceptualLBefore: 48,
    perceptualLAfter: 51,
    steps: [
      { step: 1, name: 'Red1', hex: '#FFF1F0', token: '--sora-red-1' },
      { step: 2, name: 'Red2', hex: '#FFE1DE', token: '--sora-red-2' },
      { step: 3, name: 'Red3', hex: '#FFBDB5', token: '--sora-red-3' },
      { step: 4, name: 'Red4', hex: '#FF988C', token: '--sora-red-4' },
      { step: 5, name: 'Red5', hex: '#FF7363', token: '--sora-red-5' },
      { step: 6, name: 'Red6', hex: '#FF4E3A', token: '--sora-red-6', isBase: true },
      { step: 7, name: 'Red7', hex: '#CC3827', token: '--sora-red-7' },
      { step: 8, name: 'Red8', hex: '#992417', token: '--sora-red-8' },
      { step: 9, name: 'Red9', hex: '#66140B', token: '--sora-red-9' },
    ],
  },
  {
    id: 'orange',
    label: 'Amber Orange',
    role: 'Warning / 互补同类色',
    hue: 30,
    perceptualLBefore: 62,
    perceptualLAfter: 60,
    steps: [
      { step: 1, name: 'Orange1', hex: '#FFF2E6', token: '--sora-orange-1' },
      { step: 2, name: 'Orange2', hex: '#FFE6CC', token: '--sora-orange-2' },
      { step: 3, name: 'Orange3', hex: '#FFCC99', token: '--sora-orange-3' },
      { step: 4, name: 'Orange4', hex: '#FFB266', token: '--sora-orange-4' },
      { step: 5, name: 'Orange5', hex: '#FF9B33', token: '--sora-orange-5' },
      { step: 6, name: 'Orange6', hex: '#FF8201', token: '--sora-orange-6', isBase: true },
      { step: 7, name: 'Orange7', hex: '#CC6801', token: '--sora-orange-7' },
      { step: 8, name: 'Orange8', hex: '#994E01', token: '--sora-orange-8' },
      { step: 9, name: 'Orange9', hex: '#663400', token: '--sora-orange-9' },
    ],
  },
  {
    id: 'yellow',
    label: 'Warm Yellow',
    role: 'Caution / 互补色 (+180°)',
    hue: 40,
    perceptualLBefore: 70,
    perceptualLAfter: 70,
    steps: [
      { step: 1, name: 'Yellow1', hex: '#FFF8EB', token: '--sora-yellow-1' },
      { step: 2, name: 'Yellow2', hex: '#FFF1D6', token: '--sora-yellow-2' },
      { step: 3, name: 'Yellow3', hex: '#FADFAA', token: '--sora-yellow-3' },
      { step: 4, name: 'Yellow4', hex: '#FAD282', token: '--sora-yellow-4' },
      { step: 5, name: 'Yellow5', hex: '#F7C359', token: '--sora-yellow-5' },
      { step: 6, name: 'Yellow6', hex: '#F6B430', token: '--sora-yellow-6', isBase: true },
      { step: 7, name: 'Yellow7', hex: '#C28C1F', token: '--sora-yellow-7' },
      { step: 8, name: 'Yellow8', hex: '#8F6511', token: '--sora-yellow-8' },
      { step: 9, name: 'Yellow9', hex: '#5C4007', token: '--sora-yellow-9' },
    ],
  },
];

export const neutralColors = [
  { name: 'White1', hex: '#FFFFFF', token: '--sora-white', usage: '卡片/浮层纯白背景' },
  { name: 'Background', hex: '#F5F5F5', token: '--sora-surface-page', usage: '页面底层背景色' },
  { name: 'Gray8', hex: '#F0F2F5', token: '--sora-gray-8', usage: '轻容器填充 / 输入框底色' },
  { name: 'Gray7', hex: '#E8EAED', token: '--sora-gray-7', usage: '分割线 / 弱边框' },
  { name: 'Gray6', hex: '#DCE0E6', token: '--sora-gray-6', usage: '常规边框 / 禁用底色' },
  { name: 'Gray5 / Font5', hex: '#C4C7CC', token: '--sora-gray-5', usage: '占位文字 / 禁用图标' },
  { name: 'Gray4 / Font4', hex: '#939599', token: '--sora-gray-4', usage: '辅助说明文字' },
  { name: 'Gray3 / Font3', hex: '#626366', token: '--sora-gray-3', usage: '次要正文文字' },
  { name: 'Gray2 / Font2', hex: '#313233', token: '--sora-gray-2', usage: '常规正文 / 列表小标题' },
  { name: 'Gray1 / Font1', hex: '#18191A', token: '--sora-gray-1', usage: '主标题 / 强调文字' },
];

export const typographyScale = [
  { name: 'Display', size: 24, lineHeight: 32, token: '--sora-text-display-size', usage: '页面大标题 / 关键数据展示' },
  { name: 'Headline', size: 22, lineHeight: 30, token: '--sora-text-headline-size', usage: '二级页面标题 / 弹窗主标题' },
  { name: 'Title', size: 17, lineHeight: 24, token: '--sora-text-title-size', usage: '导航栏标题 / 模块卡片标题' },
  { name: 'Body', size: 15, lineHeight: 22, token: '--sora-text-body-size', usage: '主要正文 / 列表项主文案' },
  { name: 'Body2', size: 14, lineHeight: 20, token: '--sora-text-body2-size', usage: '次要正文 / 按钮与表单内容' },
  { name: 'Support', size: 13, lineHeight: 18, token: '--sora-text-support-size', usage: '辅助提示 / 副标题说明' },
  { name: 'Label', size: 12, lineHeight: 16, token: '--sora-text-label-size', usage: '标签 / 徽章 / 底部导航文字' },
];

export const radiusScale = [
  { name: 'None', value: '0px', token: '--sora-radius-none', usage: '通栏分割 / 贴边容器' },
  { name: 'XS', value: '2px', token: '--sora-radius-xs', usage: '极小角标 / 细微标签' },
  { name: 'S', value: '4px', token: '--sora-radius-sm', usage: '复选框 / 紧凑标签' },
  { name: 'M', value: '8px', token: '--sora-radius-md', usage: '按钮 / 输入框 / 小卡片' },
  { name: 'L', value: '12px', token: '--sora-radius-lg', usage: '标准内容卡片 / 列表容器' },
  { name: 'XL', value: '16px', token: '--sora-radius-xl', usage: '底部弹窗 / 对话框容器' },
  { name: 'Full', value: '9999px', token: '--sora-radius-full', usage: '胶囊按钮 / Chips / 徽章' },
];
