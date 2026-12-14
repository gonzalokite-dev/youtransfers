import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";
import type { ReactNode } from "react";

const styles = {
  info: { cls: "bg-info-bg text-info border-info/30", Icon: Info },
  success: { cls: "bg-success-bg text-success border-success/30", Icon: CheckCircle2 },
  warning: { cls: "bg-warning-bg text-warning border-warning/30", Icon: AlertTriangle },
  danger: { cls: "bg-danger-bg text-danger border-danger/30", Icon: XCircle },
};

/** Alert with icon + text (status is never conveyed by colour alone). */
export function Notice({ tone = "info", children, role }: { tone?: keyof typeof styles; children: ReactNode; role?: "status" | "alert" }) {
  const { cls, Icon } = styles[tone];
  return (
    <div role={role} className={`flex gap-3 rounded-[var(--radius-md)] border px-4 py-3 text-sm ${cls}`}>
      <Icon aria-hidden="true" size={18} strokeWidth={1.75} className="mt-0.5 shrink-0" />
      <div className="font-medium">{children}</div>
    </div>
  );
}
