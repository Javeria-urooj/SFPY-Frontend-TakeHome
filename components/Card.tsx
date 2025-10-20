interface CardProps {
  title: string;
  value: string | number;
  helperText?: string;
}

export function Card({ title, value, helperText }: CardProps) {
  return (
    <section>
      <h2>{title}</h2>
      <strong>{value}</strong>
      {helperText ? <p>{helperText}</p> : null}
    </section>
  );
}
ace,
        boxShadow: safepayTheme.shadows.card,
        borderRadius: safepayTheme.radii.md,
        padding: "1.5rem"
      }}
    >
      <h2 style={{ margin: 0, fontSize: "0.875rem", color: safepayTheme.colors.textSecondary }}>{title}</h2>
      <div style={{ fontSize: "2rem", fontWeight: 600 }}>{value}</div>
      {helperText ? <p style={{ margin: 0, color: safepayTheme.colors.textSecondary }}>{helperText}</p> : null}
    </section>
  );
}
