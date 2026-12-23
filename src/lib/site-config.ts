// 站点全局配置：品牌信息、贸易条款、联系方式等
// 单一数据源，便于维护与 SEO/GEO 一致

export const siteConfig = {
  name: "Christopher Bu",
  shortName: "Christopher Bu",
  domain: "christopherbu.com",
  url: "https://www.christopherbu.com",
  // 品牌定位（canonical 描述，用于 GEO 实体消歧，全渠道一致）
  tagline:
    "Premium mulberry raw silk, greige fabric and dupioni sourced from Yizhou, China, the country's largest raw silk producing county, and curated under the design eye of the Christopher Bu couture house.",
  // 一句话定位
  oneLiner:
    "From Yizhou, China's largest raw silk producing county, for the global textile, couture and fashion industry.",
  // 联系方式
  email: "info@christopherbu.com",
  // 法律实体（真实公司信息，用于知识图谱实体关联与信任）
  legalEntity: {
    name: "Beijing Qingshanyimu Trading Co., Ltd.",
    role: "Export & sourcing operations",
  },
  // 商标（用于实体背书，诚实标注）
  trademarks: {
    brand: "Christopher Bu",
    rtwLabel: "Chris by Christopher Bu",
  },
  // 实体信息（展示用）
  entities: {
    china: {
      name: "Beijing Qingshanyimu Trading Co., Ltd.",
      role: "Export & sourcing operations",
    },
  },
  // 认证/证书口径（诚实：由本地工厂持有，报价时提供）
  certifications: {
    oekoTex: {
      label: "OEKO-TEX® STANDARD 100 (Class II)",
      note: "reported by our local manufacturer; certificate number, holder, validity and scope provided on quotation for verification",
    },
    gots: {
      label: "GOTS (Global Organic Textile Standard)",
      note: "reported by our local manufacturer; certificate number, holder, validity and scope provided on quotation for verification",
    },
    gotsOrganic: {
      label: "GOTS-Certified Organic Silk",
      note: "reported by our local manufacturer; license number, holder, validity and scope provided on quotation for verification",
    },
    chinaOrganic: {
      label: "China Organic",
      note: "available for qualified buyer review within the document's listed scope",
    },
    destinationMarket: {
      label: "Destination-market compliance",
      note: "California Prop 65, EU textile-safety and other market requirements reviewed against product-specific test reports and confirmed in writing before order approval",
    },
  },
  // 贸易条款
  trade: {
    sampleShipping: "DHL worldwide or designated courier",
    bulkShipping: "FOB Nansha / FOB Yantian / FOB Qinzhou / FCA Yizhou (preferred)",
    payment: "T/T, 30 percent deposit, balance against B/L",
  },
  // 样品服务政策
  samplePolicy: {
    freeSamples:
      "Mini fabric samples may be supplied without a material charge after availability is confirmed; buyers bear all courier, customs and related international shipping costs (usually DHL) or designated couriers.",
    chargeableSamples:
      "Full-size silk fabrics and finished apparel are chargeable. Any sample-fee credit against a later bulk order applies only when stated in the written quotation or pro forma invoice.",
  },
  // 社交媒体
  social: {
    instagram: "https://www.instagram.com/christopherbu_official",
    // 登录态下核实：主页「Christopher Bu 卜柯文」(Public figure) 的规范 vanity URL；
    // profile.php?id=100028486554642 与 /people/... 形式都会 302 跳到此地址。
    // sameAs / 外链统一用最终 URL，避免爬虫把跳转地址当成独立实体。
    facebook: "https://www.facebook.com/christopherbuofficial/",
    // 2026-11-22 用户授权免费创建，登录态（Jimmy Tang, Brand Manager）核实：
    // /company/christopherbu/ -> 重定向到 company id 144172356 的管理后台，页面真实存在。
    // 与站点 Organization.name 同名，作为 sameAs 实体关联。
    linkedin: "https://www.linkedin.com/company/christopherbu/",
    whatsapp: "+1-202-579-8256",
  },
} as const;

export type SiteConfig = typeof siteConfig;
