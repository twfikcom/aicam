import { ContentData, DomainItem } from './types';

export const DOMAINS: DomainItem[] = [
  { name: 'AiCameraStore.com', isMain: true },
  { name: 'AiCameraShop.com' },
  { name: 'AiCamStore.com' },
  { name: 'AiCamShop.com' },
  { name: 'AiCamMarket.com' },
  { name: 'AiCamRetail.com' },
  { name: 'AiCamSecurity.com' },
  { name: 'AiGuardCam.com' },
];

export const CONTENT: Record<'cn' | 'en', ContentData> = {
  cn: {
    brandName: 'AiCameraStore.com Group',
    price: '$3,200 USD (Fixed Price)',
    headline: '立即主导美国 AI 摄像头市场',
    subheadline: '收购顶级品牌域名 AiCameraStore.com + 8 个防御性资产。建立品牌权威，消除竞争对手。',
    section1Title: '您将获得的资产',
    mainAssetLabel: '核心旗舰店',
    defensiveAssetsLabel: '品牌防御护盾',
    valueProps: {
      prop1: {
        title: '建立瞬间信任',
        desc: '"Store" 是美国零售业的标准后缀，让客户信任您的品牌。'
      },
      prop2: {
        title: '垄断市场',
        desc: '我们已注册所有类似域名 (Shop, Market, Retail)，防止竞争对手模仿。'
      },
      prop3: {
        title: 'SEO 优势',
        desc: '拥有 "AI", "Camera", "Store" 核心关键词，Google 排名更轻松。'
      }
    },
    ctaButton: '立即购买 ($3,200)',
    contact: '联系卖家 / 咨询'
  },
  en: {
    brandName: 'AiCameraStore.com Group',
    price: '$3,200 USD (Fixed Price)',
    headline: 'Dominate the AI Camera Market Instantly.',
    subheadline: 'Secure the #1 US Brand AiCameraStore.com + 8 Defensive Assets. Stop competing. Start leading.',
    section1Title: 'The Monopoly Package',
    mainAssetLabel: 'The Headquarters',
    defensiveAssetsLabel: 'The Defensive Shield',
    valueProps: {
      prop1: {
        title: 'Instant Authority',
        desc: '"Store" is the retail standard. It tells customers you are the official source.'
      },
      prop2: {
        title: 'Competitor-Proof',
        desc: 'We secured all variations (Shop, Market, Retail). Competitors cannot copy you.'
      },
      prop3: {
        title: 'SEO Dominance',
        desc: 'Own the exact keywords customers search for.'
      }
    },
    ctaButton: 'Secure This Brand ($3,200)',
    contact: 'Contact Seller'
  }
};