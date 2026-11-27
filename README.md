# Left FNUI

一个轻量的飞牛风格 React 组件库，附中文交互演示。适用于 React 18 及以上版本，提供 TypeScript 类型和独立样式文件。本项目为独立第三方项目，并非飞牛官方项目。

本项目采用 [MIT 许可证](LICENSE)。

## 本地运行

```bash
npm install
npm run dev
```

打开终端提示的本地地址，即可查看组件及设备管理案例。构建组件库和演示站点：

```bash
npm run typecheck
npm run build
npm run preview
```

组件库产物在 `dist/`，演示站点在 `demo-dist/`。可以运行 `npm pack` 生成安装包，或将此目录作为本地依赖安装：`npm install ../left-fnui`。

## 在项目中使用

```tsx
import { useState } from 'react';
import { Button, Card, Input, Switch } from 'left-fnui';
import 'left-fnui/style.css';

export function DeviceSettings() {
  const [name, setName] = useState('我的飞牛');
  const [backup, setBackup] = useState(true);
  return (
    <Card title="设备设置" description="管理设备信息">
      <Input label="设备名称" value={name} onChange={e => setName(e.target.value)} />
      <Switch label="自动备份" checked={backup} onChange={e => setBackup(e.target.checked)} />
      <Button variant="primary" onClick={() => console.log(name, backup)}>保存</Button>
    </Card>
  );
}
```

组件库需要宿主项目提供 `react` 和 `react-dom`。样式需单独导入一次。使用本地目录或打包安装前，请先在本仓库执行 `npm install` 和 `npm run build`；`npm pack` 生成的 `.tgz` 可以通过 `npm install /path/to/left-fnui-0.1.0.tgz` 安装。

## 主题定制

引入组件样式后，可在 `:root` 或组件的祖先元素上覆写变量：

```css
:root {
  --fn-font-family: system-ui, sans-serif;
  --fn-color-primary: #6750a4;
  --fn-color-primary-hover: #523c8c;
  --fn-color-on-primary: #fff;
  --fn-color-text: #241c30;
  --fn-color-muted: #665c70;
  --fn-color-danger: #ba1a1a;
  --fn-background: #fff;
  --fn-background-hover: #f5f0fa;
  --fn-border-color: #d5cde0;
  --fn-radius: 8px;
  --fn-radius-card: 16px;
  --fn-focus-color: #b9a4ed;
}
```

变量控制基础文字、主色、危险色、组件背景、边框、圆角和焦点颜色；状态徽章等部分颜色有各自的固定样式。组件样式不会设置宿主页面的全局字体或盒模型。

参考资料见 [飞牛官方资源](docs/official-resources.md)。

## 组件

- `Button`：`variant` 支持 `primary`、`secondary`、`ghost`、`danger`；`size` 支持 `small`、`medium`、`large`，并支持原生按钮属性。
- `Card`：支持 `title`、`description`、`extra` 和子内容。
- `Input`：支持 `label`、`hint`、`error` 和原生输入属性；错误信息自动关联输入框。
- `Badge`：通过 `tone` 设置 `neutral`、`success`、`warning`、`danger`、`info`，`dot` 显示状态点。
- `Switch`：基于原生复选框，支持 `label`、`checked`、`defaultChecked` 和 `onChange`；无文字标签时请提供 `aria-label`。
- `Progress`：通过 `value`、`max` 和 `showValue` 展示进度。
- `Avatar`：支持 `src`、`alt`、`size` 或子内容。
- `Tabs`：通过 `items` 提供 `{ key, label, content, disabled? }`；支持 `value`/`onChange` 受控用法和 `defaultValue` 非受控用法，以及方向键、Home、End 导航。
- `Checkbox`：原生复选框，支持 `label`、受控和非受控状态；未设置文字标签时请提供 `aria-label`。
- `Select`：原生选择框，通过子元素传入 `option`，支持 `label`、`value`、`defaultValue` 和 `onChange`。
- `Dialog`：通过 `open` 控制显示，`title` 提供可访问名称，`onClose` 处理遮罩点击和 Escape；支持焦点约束和关闭后焦点恢复。对话框渲染到 `document.body`，需要对其统一应用主题时，请在 `:root` 上设置变量。
- `Table`：通过 `columns`（`key`、`header`、`render`）、`rows` 和 `getRowKey` 展示数据，`emptyContent` 可自定义空态。窄屏下可在表格外层设置 `overflow-x: auto`。

演示数据仅用于展示交互，不连接真实设备，也不会持久化设置。
