/**
 * Web Odometer Component Event Detail Interface
 * 定義所有自定義事件的 detail 結構
 */
export interface IWebOdometerEventDetail {
  element: HTMLElement;
  value: string;
}

/**
 * Web Odometer Component Options Interface
 * 定義元件的配置選項
 */
export interface IWebOdometerOptions {
  count?: string;
  maxCount?: number;
  duration?: number;
  easing?: string;
}
