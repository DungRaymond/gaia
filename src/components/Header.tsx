import Link from "next/link";
import IrisMark from "./IrisMark";

const NAV = [
  { href: "/", label: "Trang chủ" },
  { href: "/dich-vu", label: "Dịch vụ" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/lien-he", label: "Liên hệ" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5 text-navy-deep">
          <IrisMark className="h-8 w-8 text-navy" />
          <span className="font-display text-lg font-semibold tracking-tight">
            Khôi Minh Eye Clinic
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[15px] text-ink/70 transition-colors hover:text-navy-deep"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/lien-he"
          className="rounded-full bg-navy-deep px-5 py-2.5 text-[14px] font-medium text-paper transition-colors hover:bg-navy"
        >
          Đặt lịch khám
        </Link>
      </div>
    </header>
  );
}
