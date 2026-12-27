import type { Locale } from "./config";

/** Interface labels shared by components (accessibility text, menu buttons, etc.). */
export interface UiText {
  skipToContent: string;
  navMain: string;
  navMobile: string;
  footerNav: string;
  openMenu: string;
  closeMenu: string;
  languageLabel: string;
  chooseLanguage: string;
  homeAria: string;
  logoAlt: string;
  whatsappLabel: string;
  rssTitle: string;
  featuredArticle: string;
}

export const ui: Record<Locale, UiText> = {
  es: {
    skipToContent: "Saltar al contenido",
    navMain: "Principal",
    navMobile: "Móvil",
    footerNav: "Pie de página",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    languageLabel: "Idioma",
    chooseLanguage: "Cambiar idioma",
    homeAria: "Salguero Law – inicio",
    logoAlt: "Logo de Salguero Law",
    whatsappLabel: "Escríbenos por WhatsApp",
    rssTitle: "Perspectivas de Salguero Law",
    featuredArticle: "Artículo destacado",
  },
  en: {
    skipToContent: "Skip to content",
    navMain: "Main",
    navMobile: "Mobile",
    footerNav: "Footer",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    languageLabel: "Language",
    chooseLanguage: "Change language",
    homeAria: "Salguero Law – home",
    logoAlt: "Salguero Law logo",
    whatsappLabel: "Message us on WhatsApp",
    rssTitle: "Salguero Law Insights",
    featuredArticle: "Featured article",
  },
  "zh-CN": {
    skipToContent: "跳至正文",
    navMain: "主导航",
    navMobile: "移动端导航",
    footerNav: "页脚",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    languageLabel: "语言",
    chooseLanguage: "切换语言",
    homeAria: "Salguero Law – 首页",
    logoAlt: "Salguero Law 标志",
    whatsappLabel: "通过 WhatsApp 联系我们",
    rssTitle: "Salguero Law 洞察",
    featuredArticle: "精选文章",
  },
};

export function getUi(locale: Locale): UiText {
  return ui[locale] ?? ui.es;
}
