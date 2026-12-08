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
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-3 px-6 py-4">
        <Link href="/" className="order-1 flex items-center gap-2.5 text-navy-deep">
          <IrisMark className="h-8 w-8 text-navy" />
          <span className="font-display text-lg font-semibold tracking-tight">
            Khôi Minh Eye Clinic
          </span>
        </Link>

        <nav className="order-3 flex w-full items-center justify-center gap-6 overflow-x-auto pt-2 md:order-2 md:w-auto md:justify-start md:pt-0" aria-label="Điều hướng chính">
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
          className="order-2 rounded-full bg-navy-deep px-4 py-2.5 text-[13px] font-medium text-paper transition-colors hover:bg-navy sm:px-5 sm:text-[14px] md:order-3"
        >
          Đặt lịch khám
        </Link>
      </div>
    </header>
  );
}
