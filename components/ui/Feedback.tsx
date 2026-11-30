import clsx from "clsx";
import { Icon, type IconName } from "./Icon";
import { Spinner } from "./Spinner";
import ui from "./ui.module.css";

type AlertTone = "info" | "success" | "warning" | "danger";

const ALERT_ICONS: Record<AlertTone, IconName> = {
  info: "sparkle",
  success: "check",
  warning: "alert",
  danger: "alert"
};

interface AlertProps {
  tone?: AlertTone;
  children: React.ReactNode;
  /** `alert` interrupts screen readers; use for errors only. */
  role?: "status" | "alert";
}

export function Alert({ tone = "info", children, role = "status" }: AlertProps) {
  return (
    <div className={clsx(ui.alert, ui[`alert_${tone}`])} role={role}>
      <Icon name={ALERT_ICONS[tone]} size={18} className={ui.alertIcon} />
      <div>{children}</div>
    </div>
  );
}

interface EmptyStateProps {
  icon?: IconName;
  title: string;
  description?: string;
}

export function EmptyState({ icon = "search", title, description }: EmptyStateProps) {
  return (
    <div className={ui.empty}>
      <span className={ui.emptyIcon}>
        <Icon name={icon} size={22} />
      </span>
      <p className={ui.emptyTitle}>{title}</p>
      {description ? <p className={ui.emptyDescription}>{description}</p> : null}
    </div>
  );
}

interface ErrorStateProps {
  title: string;
  description?: string;
  onRetry?: () => void;
  retrying?: boolean;
}

export function ErrorState({ title, description, onRetry, retrying = false }: ErrorStateProps) {
  return (
    <div className={clsx(ui.empty, ui.errorState)} role="alert">
      <span className={ui.emptyIcon}>
        <Icon name="alert" size={22} />
      </span>
      <p className={ui.emptyTitle}>{title}</p>
      {description ? <p className={ui.emptyDescription}>{description}</p> : null}
      {onRetry ? (
        <button
          type="button"
          className={clsx(ui.button, ui.buttonSecondary, ui.retryButton)}
          onClick={onRetry}
          disabled={retrying}
        >
          {retrying ? <Spinner size={14} /> : <Icon name="history" size={15} />}
          {retrying ? "Retrying…" : "Try again"}
        </button>
      ) : null}
    </div>
  );
}
