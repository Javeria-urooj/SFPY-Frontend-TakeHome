import { Icon, type IconName } from "./Icon";
import ui from "./ui.module.css";

interface PanelProps {
  title: string;
  description?: React.ReactNode;
  icon?: IconName;
  actions?: React.ReactNode;
  children: React.ReactNode;
  id?: string;
}

export function Panel({ title, description, icon, actions, children, id }: PanelProps) {
  const headingId = `${id ?? title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-heading`;

  return (
    <section id={id} className={ui.panel} aria-labelledby={headingId}>
      <header className={ui.panelHeader}>
        <div className={ui.panelTitleGroup}>
          {icon ? (
            <span className={ui.panelIcon}>
              <Icon name={icon} size={16} />
            </span>
          ) : null}
          <div>
            <h2 id={headingId} className={ui.panelTitle}>
              {title}
            </h2>
            {description ? <p className={ui.panelDescription}>{description}</p> : null}
          </div>
        </div>
        {actions ? <div className={ui.panelActions}>{actions}</div> : null}
      </header>
      {children}
    </section>
  );
}
