import clsx from "clsx";
import { Icon, type IconName } from "./Icon";
import styles from "./Card.module.css";

type CardTone = "violet" | "teal" | "amber" | "rose";

interface CardProps {
  title: string;
  value: string | number;
  helperText?: string;
  icon?: IconName;
  tone?: CardTone;
}

export function Card({ title, value, helperText, icon, tone = "violet" }: CardProps) {
  return (
    <section className={clsx(styles.card, styles[tone])} aria-label={title}>
      <div className={styles.top}>
        <h2 className={styles.title}>{title}</h2>
        {icon ? (
          <span className={styles.icon}>
            <Icon name={icon} size={16} />
          </span>
        ) : null}
      </div>

      <div className={styles.value}>{value}</div>

      {helperText ? <p className={styles.helper}>{helperText}</p> : null}
    </section>
  );
}
