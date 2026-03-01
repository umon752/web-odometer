// 型別匯出 (使用 type 關鍵字)
export type { IWebOdometerEventDetail, IWebOdometerOptions } from './types';

// 為 Custom Elements 擴充全域型別定義
declare global {
  interface HTMLElementTagNameMap {
    'web-odometer': WebOdometer;
  }

  interface HTMLElementEventMap {
    'web-odometer:init': CustomEvent<IWebOdometerEventDetail>;
    'web-odometer:run': CustomEvent<IWebOdometerEventDetail>;
    'web-odometer:update': CustomEvent<IWebOdometerEventDetail>;
  }
}

// 導入型別定義
import type { IWebOdometerEventDetail } from './types';

/**
 * Odometer Web Component 類別
 * 繼承自 HTMLElement，提供標準的 Custom Element 介面
 * 實現數字滾動效果
 * @param {Number} count 初始計數值
 * @param {Number} maxCount 最大計數值，預設 99999
 * @param {Number} duration（ms）動畫持續時間，預設 1000
 * @param {String} easing 動畫緩動函數，預設 'ease-in-out'
 */
class WebOdometer extends HTMLElement {
  private maxCount: number = 99999;
  private maxNum: number = 9;
  private currentNum: string = '0';
  private currentNumArray: string[] = [];
  private duration: number = 1000;
  private easing: string = 'ease-in-out';
  private container: HTMLElement | null = null;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  /**
   * 定義觀察的屬性
   * 當這些屬性變更時會觸發 attributeChangedCallback
   */
  static get observedAttributes(): string[] {
    return ['odometer-count', 'odometer-max-count', 'duration', 'easing'];
  }

  /**
   * 元件連接到 DOM 時的回調
   */
  connectedCallback(): void {
    this._createShadowDom();
    this._init();
  }

  /**
 * 屬性變更時的回調
   */
  attributeChangedCallback(
    name: string,
    oldValue: string | null,
    newValue: string | null,
  ): void {
    if (oldValue === newValue) return;

    switch (name) {
      case 'odometer-count':
        this.currentNum = newValue || '0';
        if (this.container) {
          this._init();
        }
        break;
      case 'odometer-max-count':
        this.maxCount = this._parseNumber(newValue, 99999, 1);
        break;
      case 'duration':
        this.duration = this._parseNumber(newValue, 1000, 0);
        break;
      case 'easing':
        this.easing = newValue || 'ease-in-out';
        break;
    }
  }

  /**
   * 建立 shadow dom
   */
  private _createShadowDom(): void {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(`
      :host {
        display: inline-block;
        overflow: hidden;
      }
      .odometer-container {
        display: flex;
      }
      .odometer-container ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
    `);

    this.shadowRoot!.adoptedStyleSheets = [sheet];

    this.container = document.createElement('div');
    this.container.className = 'odometer-container';
    this.shadowRoot!.appendChild(this.container);
    
    // 計算並設定高度
    this._updateHeight();
  }

  /**
   * 更新元件高度
   */
  private _updateHeight(): void {
    // 使用 requestAnimationFrame 確保樣式已套用
    requestAnimationFrame(() => {
      const computedStyle = window.getComputedStyle(this);
      const fontSize = parseFloat(computedStyle.fontSize);
      const lineHeight = computedStyle.lineHeight;
      
      let height: number;
      if (lineHeight === 'normal') {
        // 如果 line-height 是 normal，通常約為 font-size 的 1.2 倍
        height = fontSize * 1.2;
      } else if (lineHeight.endsWith('px')) {
        height = parseFloat(lineHeight);
      } else {
        // 如果是數字（倍數）
        height = fontSize * parseFloat(lineHeight);
      }
      
      this.style.height = `${height}px`;
    });
  }

  /**
   * 初始化元件
   */
  private _init(): void {
    if (!this.container) return;

    this.container.innerHTML = '';

    // 讀取屬性
    this.currentNum = this.getAttribute('odometer-count') || '0';
    this.maxCount = this._parseNumber(this.getAttribute('odometer-max-count'), 99999, 1);
    this.duration = this._parseNumber(this.getAttribute('duration'), 1000, 0);
    this.easing = this.getAttribute('easing') || 'ease-in-out';

    console.log('this.currentNum', this.currentNum);

    if (parseInt(this.currentNum) > this.maxCount) {
      this.currentNum = `${this.maxCount}`;
    }

    this.currentNumArray = this.currentNum.split('');

    this.currentNumArray.forEach((num) => {
      const ul = this._createDigitUl(num);
      ul.style.transform = 'translate3d(0, 0, 0)';
      this.container!.appendChild(ul);
    });

    this._dispatchInitEvent();
  }

  /**
   * 建立數字列表 ul
   */
  private _createDigitUl(num: string): HTMLUListElement {
    const ul = document.createElement('ul');
    ul.dataset['num'] = num;
    const numbers = this._getNumList(0);
    numbers.forEach((n) => {
      ul.innerHTML += `<li>${n}</li>`;
    });
    return ul;
  }

  /**
   * 取得數字列表
   */
  private _getNumList(startNum: number): string[] {
    const arr: string[] = [];
    let num = startNum;
    let count = 0;
    while (count <= this.maxNum) {
      arr.push(num.toString());
      num = (num + 1) % (this.maxNum + 1);
      count++;
    }
    return arr;
  }

  /**
 * 解析數字屬性
 */
  private _parseNumber(
    value: string | null,
    defaultValue: number,
    minValue: number,
  ): number {
    if (value === null) return defaultValue;
    const parsed = parseInt(value, 10);
    if (isNaN(parsed) || parsed < minValue) return defaultValue;
    return parsed;
  }

  /**
   * 觸發 init 事件
   */
  private _dispatchInitEvent(): void {
    const initEvent = new CustomEvent<IWebOdometerEventDetail>('web-odometer:init', {
      detail: {
        element: this,
        value: this.currentNum,
      },
      bubbles: true,
      cancelable: true,
    });
    this.dispatchEvent(initEvent);
  }

  /**
   * 觸發 run 事件
   */
  private _dispatchRunEvent(): void {
    const runEvent = new CustomEvent<IWebOdometerEventDetail>('web-odometer:run', {
      detail: {
        element: this,
        value: this.currentNum,
      },
      bubbles: true,
      cancelable: true,
    });
    this.dispatchEvent(runEvent);
  }

  /**
   * 觸發 update 事件
   */
  private _dispatchUpdateEvent(): void {
    const updateEvent = new CustomEvent<IWebOdometerEventDetail>('web-odometer:update', {
      detail: {
        element: this,
        value: this.currentNum,
      },
      bubbles: true,
      cancelable: true,
    });
    this.dispatchEvent(updateEvent);
  }

  /**
   * 執行動畫
   */
  public run(): void {
    if (!this.container) return;

    const uls = this.container.querySelectorAll('ul');
    uls.forEach((ul) => {
      const num = parseInt(ul.dataset['num'] || '0');
      ul.style.transform = `translate3d(0, ${num * -10}%, 0)`;
      ul.style.transition = `transform ${this.duration}ms ${this.easing}`;
    });

    // 如果超過 maxCount，顯示「+」號
    if (parseInt(this.currentNum) >= this.maxCount) {
      const plusDiv = this.container.querySelector('div');
      if (!plusDiv) {
        const newPlusDiv = document.createElement('div');
        newPlusDiv.textContent = '+';
        this.container.appendChild(newPlusDiv);
      }
    }

    this._dispatchRunEvent();
  }

  /**
   * 更新數字
   */
  public update(newNum: string | number): void {
    if (!this.container) return;

    if (!newNum || isNaN(Number(newNum))) {
      console.warn('web-odometer.update: invalid newNum');
      return;
    }

    let targetNum = parseInt(newNum.toString());

    let overMax = false;
    if (targetNum >= this.maxCount) {
      targetNum = this.maxCount;
      overMax = true;
    }

    const newStr = targetNum.toString();
    const newArray = newStr.split('');

    const oldLength = this.currentNumArray.length;
    const newLength = newArray.length;

    // 比較長度：後面補或移除
    if (newLength > oldLength) {
      const diff = newLength - oldLength;
      for (let i = 0; i < diff; i++) {
        const ul = this._createDigitUl('0');
        // 設定一個臨時的 dataset 值，確保後續更新時會觸發
        ul.dataset['num'] = '';
        ul.style.transform = 'translate3d(0, 0, 0)';
        this.container.appendChild(ul);
      }
    } else if (newLength < oldLength) {
      const diff = oldLength - newLength;
      for (let i = 0; i < diff; i++) {
        const uls = this.container.querySelectorAll('ul');
        const lastUl = uls[uls.length - 1];
        if (lastUl) {
          this.container.removeChild(lastUl);
        }
      }
    }

    // 更新每個位數
    const uls = this.container.querySelectorAll('ul');
    uls.forEach((ul, i) => {
      const newDigit = newArray[i];
      const oldDigit = ul.dataset['num'];
      if (newDigit && newDigit !== oldDigit) {
        ul.dataset['num'] = newDigit;
        const digitNum = parseInt(newDigit, 10);
        ul.style.transform = `translate3d(0, ${digitNum * -10}%, 0)`;
        ul.style.transition = `transform ${this.duration}ms ${this.easing}`;
      }
    });

    // 加上或移除 '+'
    const plusDiv = this.container.querySelector('div');
    if (overMax) {
      if (!plusDiv) {
        const newPlusDiv = document.createElement('div');
        newPlusDiv.textContent = '+';
        this.container.appendChild(newPlusDiv);
      }
    } else {
      if (plusDiv) {
        this.container.removeChild(plusDiv);
      }
    }

    this.currentNum = newStr;
    this.currentNumArray = newArray;

    this._dispatchUpdateEvent();
  }
}

// 檢查是否已註冊
if (typeof window === 'undefined' || !window.customElements) {
  console.warn('Web Components are not supported in this environment.');
  throw new Error('Web Components are not supported in this environment.');
} else if (!window.customElements.get('web-odometer')) {
  customElements.define('web-odometer', WebOdometer);
}

// 匯出類別供外部使用
export { WebOdometer };
