import type { Metadata } from "next";
import { GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "/gioi-thieu" },
  title: "Giới thiệu — Khôi Minh Eye Clinic",
  description: "Câu chuyện, giá trị và đội ngũ bác sĩ của Khôi Minh Eye Clinic.",
};

const DOCTORS = [
  {
    name: "BS.CKI Nguyễn Thanh Hà",
    role: "Sáng lập & Trưởng phòng khám",
    bio: "15 năm kinh nghiệm nhãn khoa, chuyên sâu về bệnh lý võng mạc và đục thủy tinh thể.",
  },
  {
    name: "BS. Lê Minh Thư",
    role: "Nhãn khoa nhi",
    bio: "Chuyên khám và theo dõi cận thị học đường, nhược thị và lác mắt ở trẻ em.",
  },
  {
    name: "BS. Phạm Đức Anh",
    role: "Khúc xạ & kính thuốc",
    bio: "Chuyên đo khúc xạ, tư vấn kính áp tròng và kiểm soát tiến triển cận thị.",
  },
];

const VALUES = [
  {
    title: "Lắng nghe trước, kê đơn sau",
    desc: "Mỗi buổi khám bắt đầu bằng việc hiểu thói quen sống và mối lo thực sự của bạn.",
  },
  {
    title: "Giải thích rõ ràng, không thuật ngữ",
    desc: "Bạn luôn hiểu tình trạng mắt của mình và vì sao chúng tôi đề xuất phương án đó.",
  },
  {
    title: "Theo dõi lâu dài, không chỉ một lần khám",
    desc: "Chúng tôi nhắc lịch tái khám và sẵn sàng tư vấn giữa các lần khám khi bạn cần.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-ink/10 bg-paper-dim">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <p className="text-[14px] font-medium text-teal">Giới thiệu</p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-navy-deep">
              Thành lập từ một phòng khám nhỏ, giữ nguyên cách khám tận tâm.
            </h1>
          </div>
          <p className="text-[15px] leading-relaxed text-ink/65">
            Khôi Minh Eye Clinic mở cửa cách đây 5 năm với một phòng khám duy nhất. Từ đó,
            chúng tôi vẫn giữ nguyên nguyên tắc ban đầu: mỗi
            bệnh nhân xứng đáng được dành đủ thời gian để được lắng nghe.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 sm:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v.title}>
              <h2 className="font-display text-lg font-semibold text-navy-deep">
                {v.title}
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-ink/60">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-paper-dim">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-navy-deep">
            Đội ngũ bác sĩ
          </h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-3">
            {DOCTORS.map((doc) => (
              <div key={doc.name} className="bg-paper p-7">
                <GraduationCap className="h-6 w-6 text-teal" strokeWidth={1.6} />
                <h3 className="mt-4 font-display text-lg font-semibold text-navy-deep">
                  {doc.name}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-amber">{doc.role}</p>
                <p className="mt-3 text-[14px] leading-relaxed text-ink/60">{doc.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
