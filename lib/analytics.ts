/**
 * Simple client-side analytics utility to track key customer journey events.
 * Currently logs to the console in development, and can be easily wired up
 * to Google Analytics / Facebook Pixel / custom API in production.
 */

export type AnalyticsEventName =
  | "order_now_click"
  | "add_to_cart_click"
  | "get_directions_click"
  | "whatsapp_chat_click"
  | "gallery_filter_click"
  | "menu_scroll_depth"
  | "loyalty_signup_click"
  | "visit_us_click";

export interface AnalyticsPayload {
  section?: string;
  itemId?: string;
  itemName?: string;
  category?: string;
  depthPercent?: number;
  [key: string]: unknown;
}

export function trackEvent(event: AnalyticsEventName, payload?: AnalyticsPayload) {
  if (typeof window === "undefined") return;

  const logPayload = {
    event,
    timestamp: new Date().toISOString(),
    url: window.location.href,
    ...payload,
  };

  // Mock logging for development (Reference Doc §33 metrics)
  if (process.env.NODE_ENV === "development") {
    console.log(`[TBC Analytics]`, logPayload);
  }

  // Future integration points:
  // window.gtag?.('event', event, payload);
  // window.fbq?.('track', event, payload);
}
