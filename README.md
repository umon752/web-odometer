# web-odometer

一個用於創建平滑數字滾動動畫的 Web Component，支援自定義轉場效果。

## 特性

✨ **原生 Web Component** - 無需框架，可在任何 Web 專案中使用  
🎨 **可自定義樣式** - 支援自定義動畫時間和緩動函數  
📦 **TypeScript 支援** - 完整的型別定義  
🚀 **輕量級** - 零依賴，體積小巧  
🎯 **事件驅動** - 提供完整的生命週期事件

## 安裝

### 套件管理

```bash
# 使用 npm
npm install @umon752/web-odometer

# 使用 pnpm
pnpm add @umon752/web-odometer

# 使用 yarn
yarn add @umon752/web-odometer
```

### CDN

```html
<!-- unpkg -->
<script type="module" src="https://unpkg.com/@umon752/web-odometer"></script>

<!-- jsDelivr -->
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/@umon752/web-odometer"
></script>
```

## 使用方式

### 基本用法

```html
<!DOCTYPE html>
<html>
  <head>
    <style>
      web-odometer {
        font-size: 48px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <!-- 使用屬性設定初始值 -->
    <web-odometer count="1000" duration="1500"></web-odometer>

    <script type="module">
      import { WebOdometer } from '@umon752/web-odometer';

      const odometer = document.querySelector('web-odometer');

      // 執行動畫
      odometer.run();

      // 更新數值
      setTimeout(() => {
        odometer.update(5432);
      }, 2000);
    </script>
  </body>
</html>
```

### TypeScript 使用

```typescript
import { WebOdometer } from '@umon752/web-odometer';
import type { IWebOdometerEventDetail } from '@umon752/web-odometer';

const odometer = document.querySelector<WebOdometer>('web-odometer');

if (odometer) {
  // 監聽事件
  odometer.addEventListener(
    'web-odometer:init',
    (e: CustomEvent<IWebOdometerEventDetail>) => {
      console.log('初始化:', e.detail.value);
    },
  );

  odometer.addEventListener(
    'web-odometer:run',
    (e: CustomEvent<IWebOdometerEventDetail>) => {
      console.log('動畫執行:', e.detail.value);
    },
  );

  odometer.addEventListener(
    'web-odometer:update',
    (e: CustomEvent<IWebOdometerEventDetail>) => {
      console.log('數值更新:', e.detail.value);
    },
  );

  // 呼叫方法
  odometer.run();
  odometer.update(9999);
}
```

## API

### 屬性 (Attributes)

| 屬性        | 類型   | 預設值          | 說明                       |
| ----------- | ------ | --------------- | -------------------------- |
| `count`     | string | `'0'`           | 初始計數值                 |
| `max-count` | number | `99999`         | 最大計數值（超過會顯示 +） |
| `duration`  | number | `1000`          | 動畫持續時間（毫秒）       |
| `easing`    | string | `'ease-in-out'` | CSS 緩動函數               |

### 方法 (Methods)

#### `run(): void`

執行數字滾動動畫。

```typescript
odometer.run();
```

#### `update(newNum: string | number): void`

更新數字並觸發滾動動畫。

```typescript
odometer.update(5432);
```

### 事件 (Events)

所有事件的 `detail` 包含以下資訊：

```typescript
interface IWebOdometerEventDetail {
  element: HTMLElement;
  value: string;
}
```

#### `web-odometer:init`

元件初始化完成時觸發。

```typescript
odometer.addEventListener('web-odometer:init', (e) => {
  console.log('初始化:', e.detail);
});
```

#### `web-odometer:run`

執行動畫時觸發。

```typescript
odometer.addEventListener('web-odometer:run', (e) => {
  console.log('執行動畫:', e.detail);
});
```

#### `web-odometer:update`

更新數值時觸發。

```typescript
odometer.addEventListener('web-odometer:update', (e) => {
  console.log('更新數值:', e.detail);
});
```

## 範例

### 多個計數器

```html
<div class="counters">
  <web-odometer count="1000"></web-odometer>
  <web-odometer count="5432"></web-odometer>
  <web-odometer count="99999"></web-odometer>
</div>

<button id="runAll">全部執行</button>

<script type="module">
  import { WebOdometer } from '@umon752/web-odometer';

  const button = document.getElementById('runAll');
  const odometerEls = document.querySelectorAll('web-odometer');

  button.addEventListener('click', () => {
    odometerEls.forEach((el) => el.run());
  });
</script>
```

### 動態更新

```html
<web-odometer id="counter" count="0"></web-odometer>
<input type="number" id="input" placeholder="輸入數字" />
<button id="update">更新</button>

<script type="module">
  import { WebOdometer } from '@umon752/web-odometer';

  const counter = document.getElementById('counter');
  const input = document.getElementById('input');
  const button = document.getElementById('update');

  button.addEventListener('click', () => {
    const value = input.value;
    if (value) {
      counter.update(value);
    }
  });
</script>
```

### 自定義樣式

```html
<style>
  web-odometer {
    font-size: 64px;
    font-weight: 900;
    color: #3b82f6;
    font-family: 'Arial Black', sans-serif;
  }
</style>

<web-odometer
  count="8888"
  duration="2000"
  easing="cubic-bezier(0.68, -0.55, 0.265, 1.55)"
>
</web-odometer>
```

## 瀏覽器支援

支援所有現代瀏覽器：

- Chrome/Edge 79+
- Firefox 63+
- Safari 13.1+
- Opera 66+

## 開發

```bash
# 安裝依賴
npm install

# 編譯 TypeScript
npm run build

# 發布（需先設定 npm Trusted Publisher）
npm version patch
git push origin main --tags
# 在 GitHub 建立 Release
```

## License

MIT
