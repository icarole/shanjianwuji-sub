export type ScreenId =
  | 'search'
  | 'bag'
  | 'address'
  | 'materials'
  | 'apply'
  | 'team'
  | 'live';

export interface Product {
  id: string;
  name: string;
  spec: string;
  price: number;
  commission: number;
  image: string;
  tags: string[];
  sales: number;
  origin: string;
  description: string;
  hasPoster?: boolean;
  posterBadge?: string;
  posterHeadline?: string;
  posterQuote?: string;
  posterSub?: string;
  templateName?: string;
  templateTag?: string;
}

export interface BagItem {
  productId: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  items: { productId: string; name: string; price: number; quantity: number; image: string; spec: string }[];
  totalAmount: number;
  addressSummary: string;
  status: '待发货' | '配送中' | '已完成';
}

export interface ShippingAddress {
  id: string;
  recipient: string;
  phone: string;
  detail: string;
  isDefault: boolean;
  deliveryNote: string;
}

export interface LeaderApplication {
  name: string;
  phone: string;
  wechat: string;
  cityAndScene: string;
  submittedAt: string;
  applicationCode: string;
}

export interface RadarMetric {
  label: string;
  score: number;
}

export interface TeamMember {
  id: string;
  initial: string;
  name: string;
  role: string;
  ordersCount: number;
  metricDetail: string;
  contribution: number;
  isPrimary?: boolean;
}

export interface LiveSession {
  id: string;
  date: string;
  title: string;
  invitedCount: number;
  ordersCount: number;
  revenue: number;
  status: '已结算' | '待结算';
  commissionRate: string;
  topProduct: string;
}
