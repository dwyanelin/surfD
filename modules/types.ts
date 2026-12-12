import type { messagingApi } from "@line/bot-sdk";
import type { Client } from "pg";
import type { Browser } from "puppeteer";

// LINE text messages in this codebase carry a non-standard `wrap` flag that
// the SDK type does not declare; keep it explicit instead of using any.
export type LineTextMessage = messagingApi.TextMessage & { wrap?: boolean };
export type LineMessage =
  | messagingApi.ImageMessage
  | messagingApi.FlexMessage
  | messagingApi.TemplateMessage
  | LineTextMessage;
export type Echo = LineMessage | LineMessage[];

export type PostgresClient = Client;
export type BrowserHandle = Browser | undefined;

export interface BusinessInfo {
  name: string;
  imageUrl: string | null;
  url: string | null;
  address: string | null;
  contact: string;
  email: string | null;
  lineId: string | null;
  instagramUrl: string | null;
  facebookUrl: string | null;
}
