"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";

const SERVICES = [
  "Khám mắt tổng quát",
  "Đo kính & khúc xạ",
  "Kiểm soát cận thị học đường",
  "Điều trị khô mắt",
  "Khám mắt cho trẻ nhỏ",
  "Khác",
];

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex h-full flex-col items-start justify-center rounded-2xl border border-ink/10 bg-paper-dim p-10">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal text-paper">
          <Check className="h-5 w-5" strokeWidth={2} />
        </div>
        <h2 className="mt-5 font-display text-xl font-semibold text-navy-deep">
          Đã ghi nhận yêu cầu đặt lịch
        </h2>
        <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-ink/60">
          Phòng khám sẽ gọi lại trong vòng 24 giờ để xác nhận khung giờ khám
          phù hợp với bạn.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-[14px] font-medium text-navy-deep hover:text-teal"
        >
          Gửi yêu cầu khác
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-ink/10 bg-paper p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Họ và tên" htmlFor="name">
          <input
            id="name"
            name="name"
            required
            type="text"
            placeholder="Nguyễn Văn A"
            className="w-full rounded-lg border border-ink/15 bg-paper px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors focus:border-teal"
          />
        </Field>
        <Field label="Số điện thoại" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            required
            type="tel"
            placeholder="09xx xxx xxx"
            className="w-full rounded-lg border border-ink/15 bg-paper px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors focus:border-teal"
          />
        </Field>
      </div>

      <Field label="Dịch vụ quan tâm" htmlFor="service">
        <select
          id="service"
          name="service"
          className="w-full rounded-lg border border-ink/15 bg-paper px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors focus:border-teal"
        >
          {SERVICES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Ngày mong muốn" htmlFor="date">
          <input
            id="date"
            name="date"
            type="date"
            className="w-full rounded-lg border border-ink/15 bg-paper px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors focus:border-teal"
          />
        </Field>
        <Field label="Khung giờ" htmlFor="time">
          <select
            id="time"
            name="time"
            className="w-full rounded-lg border border-ink/15 bg-paper px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors focus:border-teal"
          >
            <option>Buổi sáng (8:00 – 12:00)</option>
            <option>Buổi chiều (13:00 – 19:00)</option>
          </select>
        </Field>
      </div>

      <Field label="Ghi chú (không bắt buộc)" htmlFor="message">
        <textarea
          id="message"
          name="message"
          rows={3}
          placeholder="Triệu chứng hoặc điều bạn muốn bác sĩ lưu ý trước..."
          className="w-full resize-none rounded-lg border border-ink/15 bg-paper px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors focus:border-teal"
        />
      </Field>

      <button
        type="submit"
        className="w-full rounded-full bg-navy-deep px-6 py-3.5 text-[15px] font-medium text-paper transition-colors hover:bg-navy sm:w-auto"
      >
        Gửi yêu cầu đặt lịch
      </button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-[13px] font-medium text-ink/70">
        {label}
      </label>
      {children}
    </div>
  );
}
