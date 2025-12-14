export type Language = 'cn' | 'en';

export interface ContentData {
  headline: string;
  subheadline: string;
  section1Title: string;
  mainAssetLabel: string;
  defensiveAssetsLabel: string;
  valueProps: {
    prop1: { title: string; desc: string };
    prop2: { title: string; desc: string };
    prop3: { title: string; desc: string };
  };
  ctaButton: string;
  contact: string;
  brandName: string;
  price: string;
}

export interface DomainItem {
  name: string;
  isMain?: boolean;
}