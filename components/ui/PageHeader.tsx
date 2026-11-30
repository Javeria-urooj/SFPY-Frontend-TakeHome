import ui from "./ui.module.css";

interface PageHeaderProps {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className={ui.pageHeader}>
      {eyebrow ? <div className={ui.eyebrow}>{eyebrow}</div> : null}
      <h1 className={ui.pageTitle}>{title}</h1>
      {description ? <p className={ui.pageDescription}>{description}</p> : null}
    </header>
  );
}
