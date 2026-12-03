export default function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-card px-3 py-1 text-xs font-medium text-fg/90">
      {children}
    </span>
  );
}
