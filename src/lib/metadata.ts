import type { Metadata } from "next";
import { SITE_NAME, urlAbsoluta } from "@/lib/site";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  /** Usa o título como está, sem acrescentar o nome do site. */
  tituloExato?: boolean;
}

export function pageMetadata({ title, description, path, image = "/og.jpg", tituloExato }: PageMetadataInput): Metadata {
  const url = urlAbsoluta(path);
  const images = [{ url: image, width: 1200, height: 630 }];
  return {
    title: tituloExato ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "pt_BR", siteName: SITE_NAME, url, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
