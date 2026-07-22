interface TechBadgeProps {
  label: string;
}

export default function TechBadge({
  label,
}: TechBadgeProps) {
  return (
    <span className="rounded-full border border-border bg-muted px-3 py-1 cursor-pointer text-xs font-medium text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
      {label}
    </span>
  );
}