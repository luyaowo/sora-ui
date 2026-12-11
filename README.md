<div align="center">
  <img src="./public/logo.svg" width="72" height="72" alt="Exora UI Logo" />
  <h1>Exora UI</h1>
  <p><strong>轻盈清透的 React 移动端组件库，开箱内置 20 套星际风缺省页插画</strong></p>
  <p>A lightweight React mobile UI library with built-in cosmic empty states.</p>
</div>

[项目仓库与文档](https://github.com/luyaowo/exora-ui)

## 核心特性

- **轻盈清透视觉**。为移动端打磨的柔和圆角、冰蓝渐变与克制微交互。
- **开箱即用插画**。内置 20 套缺省页插画，覆盖数据、搜索、网络、物流、优惠券和 AI 对话等场景。
- **TypeScript 友好**。组件提供类型定义和清晰的 Props。
- **按需引入**。按需导入组件和图标，组件样式使用 `exo-` 类名前缀，主题变量使用 `--exo-` 前缀。

## Architecture

The Exora UI monorepo uses npm workspaces.

- **`@exora-ui/tokens`** provides 60 calibrated color swatches, including five 9-step palettes derived from Brand Blue `#3072F6` and a neutral palette. It also provides light and dark semantic CSS variables, a seven-level mobile typography scale, 4px and 8px spacing, and seven container radii.
- **`@exora-ui/icons`** provides 200 SVG and React icons built on a `48×48` optical grid and normalized to `currentColor` for light and dark themes.
- **`@exora-ui/react`** provides mobile-first React 19 and TypeScript components across six categories, including 20 vector empty-state illustrations and 11 status illustrations.
- **`@exora-ui/docs`** provides 35 component demos, a 375px live mobile simulator, an icon explorer, a color derivation lab, and foundation guidelines.

## 组件列表

| 分类 | 组件 |
| --- | --- |
| 基础组件 | Button、Chip、Divider、Overlay |
| 导航组件 | NavBar、TabBar、Tabs、DropdownMenu、CascaderMenu、Cascader |
| 数据输入 | SearchBar、Picker、DatePicker、RadioGroup、Checkbox、Switch、Input、Textarea、Slider、Stepper、Rate、Upload |
| 信息展示 | List、ListItem、Avatar、Badge、Card、NoticeBar、Tag、Steps |
| 信息反馈 | Dialog、ActionSheet、ShareSheet、Toast、Popover、Result |
| 空状态 | Empty |

## Local Development

```bash
npm install
npm run dev      # Start interactive docs at http://localhost:4322
npm run build    # Production build -> apps/docs/dist
```

## 迁移到 Exora UI

将包导入路径切换到 `@exora-ui/*`。组件样式和主题样式分别通过 `@exora-ui/react/css` 与 `@exora-ui/tokens/css` 引入。项目中自定义的组件样式覆盖也需要切换到 `exo-` 类名和 `--exo-` CSS 变量。

图标类型请使用 `ExoraIconProps`、`ExoraIconComponent` 和 `ExoraIconMeta`。图标提取脚本的环境变量为 `EXORA_ICON_SKETCH`，也可继续通过第一个命令行参数传入 Sketch 文件路径。

## 贡献

修改组件、图标或设计令牌后，用 `npm run dev` 在文档站查看示例，并在提交前运行 `npm run build`。提交 PR 时说明影响的包和验证方式。

## License

[MIT](./LICENSE) © 2026 Luyao Fan
