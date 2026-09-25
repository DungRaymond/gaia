import Link from "next/link";
import IrisMark from "./IrisMark";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-navy-deep text-paper">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <IrisMark className="h-7 w-7 text-amber" />
              <span className="font-display text-lg font-semibold">Khôi Minh Eye Clinic</span>
            </div>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-paper/65">
              Phòng khám chuyên khoa mắt, đồng hành cùng thị lực của bạn qua
              từng giai đoạn cuộc sống.
            </p>
          </div>

          <div>
            <p className="text-[13px] font-medium uppercase tracking-wide text-paper/50">
              Điều hướng
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-paper/75">
              <li><Link href="/" className="hover:text-amber">Trang chủ</Link></li>
              <li><Link href="/dich-vu" className="hover:text-amber">Dịch vụ</Link></li>
              <li><Link href="/gioi-thieu" className="hover:text-amber">Giới thiệu</Link></li>
              <li><Link href="/lien-he" className="hover:text-amber">Liên hệ</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[13px] font-medium uppercase tracking-wide text-paper/50">
              Liên hệ
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-paper/75">
              <li>
                <a href="https://www.google.com/maps/search/?api=1&query=14TT16+Khu+do+thi+Van+Phu+Kien+Hung+Ha+Noi" className="hover:text-amber hover:underline">
                  Số 14TT16, Khu đô thị Văn Phú, Kiến Hưng, Hà Nội
                </a>
              </li>
              <li><a href="tel:0868880418" className="hover:text-amber hover:underline">0868880418</a></li>
              <li>gaiacosmetics256@gmail.com</li>
              <li>T2–T7: 8:00 – 19:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-paper/10 pt-6 text-[13px] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Khôi Minh Eye Clinic. Mọi quyền được bảo lưu.</p>
          <p>Được tạo với Next.js</p>
        </div>
      </div>
    </footer>
  );
}
