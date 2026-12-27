import { cn } from "cn";

export function DetailRow({
  label,
  value,
  className,
  labelClassName,
}: {
  label: string;
  value: string;
  className?: string;
  labelClassName?: string;
}) {
  return (
    <div className={className}>
      <dt
        className={cn(
          "text-xs font-medium tracking-[0.12em] uppercase",
          labelClassName,
        )}
      >
        {label}
      </dt>
      <dd className="mt-1 font-heading leading-6">{value}</dd>
    </div>
  );
}
