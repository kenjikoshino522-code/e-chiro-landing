"use client";

import { useState, type FormEvent } from "react";
import FadeIn from "@/components/FadeIn";
import AfterInquirySteps from "@/components/business/AfterInquirySteps";
import {
  BUSINESS_EMPLOYEE_COUNTS,
  BUSINESS_INQUIRY_TYPES,
  BUSINESS_OFFICE_FREQUENCIES,
} from "@/lib/business";

type Status = "idle" | "submitting" | "success" | "error";

const INPUT_CLASS =
  "mt-2 w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue";

function Required() {
  return <span className="text-red-500">*</span>;
}

export default function BusinessContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [inquiryType, setInquiryType] = useState("");
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [employeeCount, setEmployeeCount] = useState("");
  const [officeFrequency, setOfficeFrequency] = useState("");
  const [referrer, setReferrer] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/business-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          company,
          name,
          email,
          phone,
          employeeCount,
          officeFrequency,
          referrer,
          message,
        }),
      });
      const result = await res.json();
      if (!res.ok || !result.ok) {
        setErrorMessage(result.error || "送信に失敗しました。時間をおいて再度お試しください。");
        setStatus("error");
        return;
      }
      setStatus("success");
      // 広告の成果計測用。計測タグ導入時にこのイベントを使う。
      window.dispatchEvent(new CustomEvent("business_inquiry_submitted"));
    } catch {
      setErrorMessage("通信エラーが発生しました。時間をおいて再度お試しください。");
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 bg-brand-blue px-4 py-20 text-white sm:px-6 sm:py-28">
      <div className="mx-auto max-w-xl">
        <div className="text-center">
          <FadeIn variant="scale">
            <p className="flex items-center justify-center gap-2 font-heading text-sm font-bold tracking-widest text-brand-yellow">
              <span aria-hidden="true" className="h-px w-5 bg-white/40" />
              CONTACT
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              まずは、無料相談から。
            </h2>
          </FadeIn>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/90">
            導入するか決まっていなくても大丈夫です。人数や頻度が未定でも、お気軽にご相談ください。
          </p>
        </div>

        {status === "success" ? (
          <div className="mt-10 rounded-2xl bg-white p-8 text-center text-neutral-900">
            <p className="text-lg font-extrabold">お問い合わせありがとうございます。</p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">
              内容を確認のうえ、ご担当者様へご連絡いたします。
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-6 rounded-2xl bg-white p-6 text-neutral-900 sm:p-8"
          >
            <fieldset>
              <legend className="text-sm font-bold">
                ご相談内容 <Required />
              </legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {BUSINESS_INQUIRY_TYPES.map((type) => (
                  <label
                    key={type}
                    className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-neutral-300 px-3 py-2 text-sm has-[:checked]:border-brand-blue has-[:checked]:bg-brand-blue/5"
                  >
                    <input
                      type="radio"
                      name="inquiryType"
                      value={type}
                      checked={inquiryType === type}
                      onChange={() => setInquiryType(type)}
                      required
                      className="h-4 w-4 accent-brand-blue"
                    />
                    {type}
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="company" className="block text-sm font-bold">
                会社名 <Required />
              </label>
              <input id="company" type="text" required autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} className={INPUT_CLASS} />
            </div>

            <div>
              <label htmlFor="contactName" className="block text-sm font-bold">
                ご担当者名 <Required />
              </label>
              <input id="contactName" type="text" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={INPUT_CLASS} />
            </div>

            <div>
              <label htmlFor="contactEmail" className="block text-sm font-bold">
                メールアドレス <Required />
              </label>
              <input id="contactEmail" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={INPUT_CLASS} />
            </div>

            <div>
              <label htmlFor="contactPhone" className="block text-sm font-bold">
                電話番号（任意）
              </label>
              <input id="contactPhone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={INPUT_CLASS} />
            </div>

            <div>
              <label htmlFor="employeeCount" className="block text-sm font-bold">
                従業員数 <Required />
              </label>
              <select id="employeeCount" required value={employeeCount} onChange={(e) => setEmployeeCount(e.target.value)} className={INPUT_CLASS}>
                <option value="" disabled>
                  選択してください
                </option>
                {BUSINESS_EMPLOYEE_COUNTS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="officeFrequency" className="block text-sm font-bold">
                出社頻度 <Required />
              </label>
              <select id="officeFrequency" required value={officeFrequency} onChange={(e) => setOfficeFrequency(e.target.value)} className={INPUT_CLASS}>
                <option value="" disabled>
                  選択してください
                </option>
                {BUSINESS_OFFICE_FREQUENCIES.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="referrer" className="block text-sm font-bold">
                ご紹介者名（任意）
              </label>
              <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                e-CHIROをご紹介くださった方がいれば、お名前をご記入ください。
              </p>
              <input id="referrer" type="text" maxLength={100} value={referrer} onChange={(e) => setReferrer(e.target.value)} className={INPUT_CLASS} />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-bold">
                ご相談内容の詳細（任意）
              </label>
              <textarea id="message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className={INPUT_CLASS} />
            </div>

            {status === "error" && (
              <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full rounded-full bg-brand-yellow px-8 py-4 text-base font-extrabold text-brand-blue shadow-lg transition hover:opacity-90 disabled:opacity-60"
            >
              {status === "submitting" ? "送信中…" : "無料で相談する"}
            </button>

            <AfterInquirySteps />
          </form>
        )}

        <p className="mt-10 text-sm leading-relaxed text-white/90">
          P.S. 初回1回のトライアルは無料です。当日、その場で契約をお願いすることはありません。続けるかどうかは、社員の皆さんの反応を見てからご判断ください。
        </p>
      </div>
    </section>
  );
}
