import type { Locale } from "./config";
import { localeMeta } from "./config";
import { routes } from "./routing";

export type NavLink = { label: string; href: string };
export type FooterColumn = { title: string; links: NavLink[] };

/** Brand facts – identical in every language. */
export const brand = {
  name: "Salguero Law",
  legalName: "Salguero Law LLC",
  /** Public URL – set `site` in astro.config.mjs (or the SITE_URL env var). */
  url: (import.meta.env.SITE ?? "https://www.salguerolaw.com").replace(/\/$/, ""),
  email: "contacto@salguerolaw.com",
  whatsapp: "https://wa.link/3u7b4r",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "X (Twitter)", href: "https://x.com/" },
  ] satisfies NavLink[],
};

/** Text that changes with the language. */
export interface SiteText {
  /** Default title for the home page and pages without their own title. */
  title: string;
  description: string;
  cta: NavLink;
  /** Secondary call to action (hero, about, closing CTA band). */
  liveDemo: NavLink;
  nav: {
    main: NavLink[];
    /** Links in the "Páginas" dropdown. */
    pages: NavLink[];
    pagesLabel: string;
  };
  footer: {
    columns: FooterColumn[];
  };
}

const year = new Date().getFullYear();

export const siteText: Record<Locale, SiteText> = {
  es: {
    title: "Salguero Law — Fiscalidad, estructuración y expansión internacional",
    description:
      "Firma con presencia en Estados Unidos que asesora a empresarios, inversionistas y profesionales en planificación fiscal internacional, constitución de sociedades, estructuras corporativas y banca internacional.",
    cta: { label: "Agendar consulta", href: routes.contact.es },
    liveDemo: { label: "Programa de Partners", href: routes.partners.es },
    nav: {
      main: [
        { label: "Servicios", href: routes.services.es },
        { label: "Enfoque", href: routes.approach.es },
        { label: "Partners", href: routes.partners.es },
        { label: "Nosotros", href: routes.about.es },
        { label: "Perspectivas", href: routes.blog.es },
      ],
      pages: [
        { label: "Inicio", href: routes.home.es },
        { label: "Servicios", href: routes.services.es },
        { label: "Enfoque", href: routes.approach.es },
        { label: "Partners", href: routes.partners.es },
        { label: "Nosotros", href: routes.about.es },
        { label: "Perspectivas", href: routes.blog.es },
        { label: "Artículo destacado", href: "/blog/como-constituir-una-llc-en-estados-unidos-desde-mexico" },
        { label: "Agendar consulta", href: routes.contact.es },
      ],
      pagesLabel: "Páginas",
    },
    footer: {
      columns: [
        {
          title: "Servicios",
          links: [
            { label: "Planificación fiscal", href: routes.services.es },
            { label: "Internacionalización", href: routes.services.es },
            { label: "Constitución de sociedades", href: routes.services.es },
            { label: "Holdings y estructuras", href: routes.services.es },
            { label: "Banca internacional", href: routes.services.es },
          ],
        },
        {
          title: "Firma",
          links: [
            { label: "Nosotros", href: routes.about.es },
            { label: "Enfoque", href: routes.approach.es },
            { label: "Proceso de trabajo", href: `${routes.services.es}#proceso` },
            { label: "Agendar consulta", href: routes.contact.es },
          ],
        },
        {
          title: "Partners",
          links: [
            { label: "Referral Partner Program", href: routes.partners.es },
            { label: "Cómo funciona", href: routes.partners.es },
            { label: "Comisión del 5 %", href: routes.partners.es },
            { label: "Aplicar al programa", href: routes.contact.es },
          ],
        },
        {
          title: "Recursos",
          links: [
            { label: "Perspectivas", href: routes.blog.es },
            { label: "Jurisdicciones", href: `${routes.services.es}#jurisdicciones` },
            { label: "Preguntas frecuentes", href: routes.services.es },
            { label: "Contacto", href: routes.contact.es },
          ],
        },
        {
          title: "Legal",
          links: [
            { label: "Política de privacidad", href: routes.privacy.es },
            { label: "Términos de servicio", href: routes.terms.es },
            { label: "Tus derechos y opciones", href: `${routes.privacy.es}#tus-derechos-y-opciones` },
          ],
        },
      ],
    },
  },

  en: {
    title: "Salguero Law — International tax, structuring and business expansion",
    description:
      "US-based firm advising entrepreneurs, investors and professionals on international tax planning, company formation, corporate structures and international banking.",
    cta: { label: "Book a consultation", href: routes.contact.en },
    liveDemo: { label: "Partner Program", href: routes.partners.en },
    nav: {
      main: [
        { label: "Services", href: routes.services.en },
        { label: "Approach", href: routes.approach.en },
        { label: "Partners", href: routes.partners.en },
        { label: "About", href: routes.about.en },
        { label: "Insights", href: routes.blog.en },
      ],
      pages: [
        { label: "Home", href: routes.home.en },
        { label: "Services", href: routes.services.en },
        { label: "Approach", href: routes.approach.en },
        { label: "Partners", href: routes.partners.en },
        { label: "About", href: routes.about.en },
        { label: "Insights", href: routes.blog.en },
        { label: "Featured article", href: "/en/blog/how-to-form-an-llc-in-the-us-from-mexico" },
        { label: "Book a consultation", href: routes.contact.en },
      ],
      pagesLabel: "Pages",
    },
    footer: {
      columns: [
        {
          title: "Services",
          links: [
            { label: "International tax planning", href: routes.services.en },
            { label: "Business internationalization", href: routes.services.en },
            { label: "Company formation", href: routes.services.en },
            { label: "Holdings & structures", href: routes.services.en },
            { label: "International banking", href: routes.services.en },
          ],
        },
        {
          title: "Firm",
          links: [
            { label: "About", href: routes.about.en },
            { label: "Approach", href: routes.approach.en },
            { label: "How we work", href: `${routes.services.en}#process` },
            { label: "Book a consultation", href: routes.contact.en },
          ],
        },
        {
          title: "Partners",
          links: [
            { label: "Referral Partner Program", href: routes.partners.en },
            { label: "How it works", href: routes.partners.en },
            { label: "5% commission", href: routes.partners.en },
            { label: "Apply to the program", href: routes.contact.en },
          ],
        },
        {
          title: "Resources",
          links: [
            { label: "Insights", href: routes.blog.en },
            { label: "Jurisdictions", href: `${routes.services.en}#jurisdictions` },
            { label: "FAQ", href: routes.services.en },
            { label: "Contact", href: routes.contact.en },
          ],
        },
        {
          title: "Legal",
          links: [
            { label: "Privacy policy", href: routes.privacy.en },
            { label: "Terms of service", href: routes.terms.en },
            { label: "Your rights and choices", href: `${routes.privacy.en}#your-rights-and-choices` },
          ],
        },
      ],
    },
  },

  "zh-CN": {
    title: "Salguero Law — 国际税务、架构设计与海外扩张",
    description:
      "总部位于美国的律师事务所，为企业家、投资者和专业人士提供国际税务规划、公司设立、公司架构及国际银行服务。",
    cta: { label: "预约咨询", href: routes.contact["zh-CN"] },
    liveDemo: { label: "合作伙伴计划", href: routes.partners["zh-CN"] },
    nav: {
      main: [
        { label: "服务", href: routes.services["zh-CN"] },
        { label: "方法", href: routes.approach["zh-CN"] },
        { label: "合作伙伴", href: routes.partners["zh-CN"] },
        { label: "关于我们", href: routes.about["zh-CN"] },
        { label: "洞察", href: routes.blog["zh-CN"] },
      ],
      pages: [
        { label: "首页", href: routes.home["zh-CN"] },
        { label: "服务", href: routes.services["zh-CN"] },
        { label: "方法", href: routes.approach["zh-CN"] },
        { label: "合作伙伴", href: routes.partners["zh-CN"] },
        { label: "关于我们", href: routes.about["zh-CN"] },
        { label: "洞察", href: routes.blog["zh-CN"] },
        { label: "精选文章", href: "/zh/blog/how-to-form-an-llc-in-the-us-from-mexico" },
        { label: "预约咨询", href: routes.contact["zh-CN"] },
      ],
      pagesLabel: "页面",
    },
    footer: {
      columns: [
        {
          title: "服务",
          links: [
            { label: "国际税务规划", href: routes.services["zh-CN"] },
            { label: "企业国际化", href: routes.services["zh-CN"] },
            { label: "公司设立", href: routes.services["zh-CN"] },
            { label: "控股与架构", href: routes.services["zh-CN"] },
            { label: "国际银行", href: routes.services["zh-CN"] },
          ],
        },
        {
          title: "事务所",
          links: [
            { label: "关于我们", href: routes.about["zh-CN"] },
            { label: "方法", href: routes.approach["zh-CN"] },
            { label: "工作流程", href: `${routes.services["zh-CN"]}#process` },
            { label: "预约咨询", href: routes.contact["zh-CN"] },
          ],
        },
        {
          title: "合作伙伴",
          links: [
            { label: "推荐合作伙伴计划", href: routes.partners["zh-CN"] },
            { label: "运作方式", href: routes.partners["zh-CN"] },
            { label: "5% 佣金", href: routes.partners["zh-CN"] },
            { label: "申请加入计划", href: routes.contact["zh-CN"] },
          ],
        },
        {
          title: "资源",
          links: [
            { label: "洞察", href: routes.blog["zh-CN"] },
            { label: "司法辖区", href: `${routes.services["zh-CN"]}#jurisdictions` },
            { label: "常见问题", href: routes.services["zh-CN"] },
            { label: "联系方式", href: routes.contact["zh-CN"] },
          ],
        },
        {
          title: "法律",
          links: [
            { label: "隐私政策", href: routes.privacy["zh-CN"] },
            { label: "服务条款", href: routes.terms["zh-CN"] },
            { label: "您的权利与选择", href: `${routes.privacy["zh-CN"]}#您的权利与选择` },
          ],
        },
      ],
    },
  },
};

export function getSite(locale: Locale) {
  const text = siteText[locale] ?? siteText.es;
  const meta = localeMeta[locale] ?? localeMeta.es;
  return {
    ...brand,
    ...text,
    copyright: `© ${year} ${brand.legalName}`,
    locale: meta.ogLocale,
    htmlLang: meta.htmlLang,
    dateLocale: meta.dateLocale,
  };
}

export type SiteConfig = ReturnType<typeof getSite>;
