/**
 * 404 page content (src/pages/404.astro).
 */
import { siteConfig } from "@/config/site";

export const notFound = {
  seo: {
    title: "Página no encontrada",
    description: "La página que buscas puede haberse movido. Vuelve al inicio o agenda una consulta.",
  },
  code: "404",
  title: "Esta página no está en el mapa",
  description: "El enlace puede ser antiguo o la página se movió. Nuestra firma sigue atendiendo clientes en México, Estados Unidos y España.",
  primary: { label: "Volver al inicio", href: "/" },
  secondary: { label: siteConfig.cta.label, href: siteConfig.cta.href },
};
