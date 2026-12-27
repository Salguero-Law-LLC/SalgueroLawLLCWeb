import type { Locale } from "@/i18n/config";
import * as homeEs from "./es/home";
import * as homeEn from "./en/home";
import * as homeZh from "./zh/home";
import * as serviciosEs from "./es/servicios";
import * as serviciosEn from "./en/servicios";
import * as serviciosZh from "./zh/servicios";
import * as enfoqueEs from "./es/enfoque";
import * as enfoqueEn from "./en/enfoque";
import * as enfoqueZh from "./zh/enfoque";
import * as nosotrosEs from "./es/nosotros";
import * as nosotrosEn from "./en/nosotros";
import * as nosotrosZh from "./zh/nosotros";
import * as partnersEs from "./es/partners";
import * as partnersEn from "./en/partners";
import * as partnersZh from "./zh/partners";
import * as blogEs from "./es/blog";
import * as blogEn from "./en/blog";
import * as blogZh from "./zh/blog";
import * as consultaEs from "./es/consulta";
import * as consultaEn from "./en/consulta";
import * as consultaZh from "./zh/consulta";
import { notFound as notFoundEs } from "./es/not-found";
import { notFound as notFoundEn } from "./en/not-found";
import { notFound as notFoundZh } from "./zh/not-found";
import * as legalEs from "./es/legal";
import * as legalEn from "./en/legal";
import * as legalZh from "./zh/legal";
import * as sharedEs from "./es/shared";
import * as sharedEn from "./en/shared";
import * as sharedZh from "./zh/shared";

type Home = typeof homeEs;
type Servicios = typeof serviciosEs;
type Enfoque = typeof enfoqueEs;
type Nosotros = typeof nosotrosEs;
type Partners = typeof partnersEs;
type Blog = typeof blogEs;
type Consulta = typeof consultaEs;
type NotFound = typeof notFoundEs;
type Legal = typeof legalEs;
type Shared = typeof sharedEs;

/** Pick the namespace of the requested locale (falls back to Spanish). */
function pick<T>(locale: Locale, es: T, en: unknown, zh: unknown): T {
  if (locale === "en") return en as T;
  if (locale === "zh-CN") return zh as T;
  return es;
}

export const getHome = (locale: Locale): Home => pick<Home>(locale, homeEs, homeEn, homeZh);
export const getServicios = (locale: Locale): Servicios => pick<Servicios>(locale, serviciosEs, serviciosEn, serviciosZh);
export const getEnfoque = (locale: Locale): Enfoque => pick<Enfoque>(locale, enfoqueEs, enfoqueEn, enfoqueZh);
export const getNosotros = (locale: Locale): Nosotros => pick<Nosotros>(locale, nosotrosEs, nosotrosEn, nosotrosZh);
export const getPartners = (locale: Locale): Partners => pick<Partners>(locale, partnersEs, partnersEn, partnersZh);
export const getBlog = (locale: Locale): Blog => pick<Blog>(locale, blogEs, blogEn, blogZh);
export const getConsulta = (locale: Locale): Consulta => pick<Consulta>(locale, consultaEs, consultaEn, consultaZh);
export const getNotFound = (locale: Locale): NotFound => pick<NotFound>(locale, notFoundEs, notFoundEn, notFoundZh);
export const getLegal = (locale: Locale): Legal => pick<Legal>(locale, legalEs, legalEn, legalZh);
export const getShared = (locale: Locale): Shared => pick<Shared>(locale, sharedEs, sharedEn, sharedZh);
