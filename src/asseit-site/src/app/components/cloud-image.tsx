"use client";
import Image, { type ImageLoaderProps, type ImageProps } from "next/image";

/**
 * Loader para imagens hospedadas no Cloudinary.
 * Pede ao próprio Cloudinary a imagem já redimensionada (w_) e no melhor
 * formato/qualidade para o navegador (f_auto, q_auto) — em vez de baixar a
 * foto original, que costuma ter vários MB.
 */
function cloudinaryLoader({ src, width }: ImageLoaderProps) {
  // remove transformações antigas (q_auto/f_auto) para não duplicar
  const clean = src.replace(/\/upload\/(?:(?:q_auto|f_auto)\/)+/, "/upload/");
  return clean.replace("/upload/", `/upload/f_auto,q_auto,c_limit,w_${width}/`);
}

export default function CloudImage(props: Omit<ImageProps, "loader">) {
  // eslint-disable-next-line jsx-a11y/alt-text
  return <Image {...props} loader={cloudinaryLoader} />;
}
