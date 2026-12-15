/**
 * Blog content (routes "/blog" and "/blog/[slug]").
 * ------------------------------------------------------------
 * Posts themselves live in src/content/blog/*.mdx – this file holds
 * the page text around them: headings, tabs, newsletter and labels.
 * Note: post bodies are legacy template content (phase 2 rewrite);
 * only the labels and categories are localized here.
 */
import { siteConfig } from "@/config/site";

export const blogPage = {
  seo: {
    title: "Perspectivas",
    description: "Análisis de fiscalidad internacional, estructuras corporativas y expansión de negocios entre México, Estados Unidos y España.",
  },
  hero: {
    title: "Perspectivas\nSalguero Law",
    description: "Fiscalidad internacional, estructuras corporativas y lecciones de expansión entre México, Estados Unidos y España.",
  },
  /**
   * Category tabs. The first one shows every post; the others match the
   * `category` field in the post frontmatter.
   */
  categories: ["Todos", "Guías prácticas", "Novedades de la firma", "Cumplimiento", "Casos"],
  filterLabel: "Filtrar artículos por categoría",
  latestTitle: "Artículos recientes",
  /** Posts shown in the grid before "Load more posts". */
  pageSize: 6,
  loadMore: "Cargar más artículos",
  empty: "Aún no hay artículos en esta categoría.",
  newsletter: {
    title: "Recibe nuevos artículos en tu correo",
    description: "Un correo al mes. Cancela cuando quieras.",
    label: "Correo electrónico",
    placeholder: "tu@correo.com",
    button: "Suscribirme",
    success: "¡Gracias! Ya estás en la lista — revisa tu correo.",
    error: "Por favor ingresa un correo válido.",
  },
};

export const postPage = {
  breadcrumb: { label: "Perspectivas", href: "/blog" },
  breadcrumbLabel: "Migas de pan",
  tocTitle: "En esta página",
  shareTitle: "Compartir",
  /** {url} and {title} are replaced with the post URL and title. */
  share: [
    { label: "in", name: "Compartir en LinkedIn", href: "https://www.linkedin.com/sharing/share-offsite/?url={url}" },
    { label: "X", name: "Compartir en X", href: "https://x.com/intent/post?url={url}&text={title}" },
  ],
  copyLink: { name: "Copiar enlace", copied: "Enlace copiado" },
  authorTitle: "Autor",
  writtenBy: "Escrito por",
  tagsLabel: "Etiquetas",
  related: {
    eyebrow: { label: "Perspectivas", tone: "violet" as const, icon: "M8.875 8.875h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Zm-6.15 6.15h4.1v4.1h-4.1v-4.1Zm6.15 0h4.1v4.1h-4.1v-4.1Z" },
    title: "Artículos relacionados",
    viewAll: { label: "Ver todo", href: "/blog" },
    /** Posts per page and the most page buttons shown. */
    count: 3,
    maxPages: 5,
    paginationLabel: "Páginas de artículos relacionados",
    pageLabel: "Página",
  },
  publisher: siteConfig.name,
};
