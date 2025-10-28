import type { StaticImageData } from "next/image";

export type Me = { id: string; name?: string; email?: string } | null;

export type Subscription = {
  id: string;
  name: string;
  principal?: number;
  profit?: number;
};

export type AccountPanelState = {
  loading: boolean;
  me: Me;
  subs: Subscription[];
  isLoggedIn: boolean;
  hasSubs: boolean;
  reload: () => Promise<void>;
  logout: () => Promise<void>;
};

export type EventCardData = {
  title: string;
  period: string;
  img: StaticImageData;
};

export type MetricItem = {
  label: string;
  unit: "%" | "명" | "억원";
  value: number;
  chip: string;
};

export type ReviewItem = {
  name: string;
  body: string;
  amount: string;
  fixed: string;
  profit: string;
};
