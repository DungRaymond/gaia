export default function IrisMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22.5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="24" cy="24" r="15" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2.2 3.4" />
      <circle cx="24" cy="24" r="7" fill="currentColor" />
      <circle cx="21.4" cy="21.2" r="1.8" fill="var(--color-paper)" />
    </svg>
  );
}
