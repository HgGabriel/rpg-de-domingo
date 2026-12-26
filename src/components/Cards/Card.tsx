import React, { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./style.module.scss";

interface CardProps {
  thumbnail: string;
  title: string;
  desc?: string;
  /** Texto pequeno no canto (tipo, raridade...). */
  tag?: string;
  /** Imagem usada se a principal não carregar. */
  fallback?: string;
  /** "cover" para fotos, "contain" para ilustrações com fundo transparente. */
  fit?: "cover" | "contain";
  size?: "large" | "medium" | "small";
  active?: boolean;
  to?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  thumbnail,
  title,
  desc,
  tag,
  fallback,
  fit = "cover",
  size = "large",
  active = false,
  to,
  onClick,
}) => {
  const [src, setSrc] = useState(thumbnail);

  const className = [
    styles.card,
    styles[size],
    fit === "contain" ? styles.contain : "",
    active ? styles.active : "",
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <img
        className={styles.card_image}
        src={src}
        alt=""
        loading="lazy"
        onError={() => fallback && src !== fallback && setSrc(fallback)}
      />
      <div className={styles.card_shade} />
      {tag && <span className={styles.card_tag}>{tag}</span>}
      <div className={styles.card_body}>
        <h3 className={styles.card_title}>{title}</h3>
        {desc && <p className={styles.card_description}>{desc}</p>}
      </div>
    </>
  );

  if (to) {
    return (
      <Link className={className} to={to}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick} aria-pressed={active}>
      {content}
    </button>
  );
};
