import { NextResponse } from "next/server";
import { CONTACT_EMAIL } from "@/lib/constants";
import {
  BUSINESS_EMPLOYEE_COUNTS,
  BUSINESS_INQUIRY_TYPES,
  BUSINESS_OFFICE_FREQUENCIES,
} from "@/lib/business";

export const runtime = "nodejs";

type BusinessInquiryPayload = {
  inquiryType: string;
  company: string;
  name: string;
  email: string;
  phone?: string;
  employeeCount: string;
  officeFrequency: string;
  referrer?: string;
  message?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function nonEmpty(value: unknown, max = 200): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= max;
}

function isValidPayload(body: unknown): body is BusinessInquiryPayload {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  if (!nonEmpty(b.inquiryType) || !(BUSINESS_INQUIRY_TYPES as readonly string[]).includes(b.inquiryType)) return false;
  if (!nonEmpty(b.company) || !nonEmpty(b.name)) return false;
  if (!nonEmpty(b.email) || !EMAIL_PATTERN.test(b.email.trim())) return false;
  if (b.phone !== undefined && (typeof b.phone !== "string" || b.phone.length > 50)) return false;
  if (!nonEmpty(b.employeeCount) || !(BUSINESS_EMPLOYEE_COUNTS as readonly string[]).includes(b.employeeCount)) return false;
  if (!nonEmpty(b.officeFrequency) || !(BUSINESS_OFFICE_FREQUENCIES as readonly string[]).includes(b.officeFrequency)) return false;
  if (b.referrer !== undefined && (typeof b.referrer !== "string" || b.referrer.length > 100)) return false;
  if (b.message !== undefined && (typeof b.message !== "string" || b.message.length > 4000)) return false;
  return true;
}

function buildNotificationLines(p: BusinessInquiryPayload) {
  return [
    "【法人のお問い合わせ】",
    `ご相談内容: ${p.inquiryType}`,
    `会社名: ${p.company}`,
    `ご担当者名: ${p.name}`,
    `メール: ${p.email}`,
    p.phone ? `電話番号: ${p.phone}` : null,
    `従業員数: ${p.employeeCount}`,
    `出社頻度: ${p.officeFrequency}`,
    p.referrer?.trim() ? `ご紹介者名: ${p.referrer.trim()}` : null,
    p.message ? `詳細: ${p.message}` : null,
  ].filter(Boolean) as string[];
}

async function sendLineNotification(p: BusinessInquiryPayload): Promise<boolean> {
  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN;
  const userId = process.env.LINE_ADMIN_USER_ID;
  if (!token || !userId) return false;
  const res = await fetch("https://api.line.me/v2/bot/message/push", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ to: userId, messages: [{ type: "text", text: buildNotificationLines(p).join("\n") }] }),
  });
  return res.ok;
}

async function sendAdminEmail(p: BusinessInquiryPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      from: "e-CHIRO法人お問い合わせ <noreply@mail.e-chiro.site>",
      to: [CONTACT_EMAIL],
      reply_to: p.email,
      subject: `【法人のお問い合わせ】${p.company} ${p.name}様`,
      text: buildNotificationLines(p).join("\n"),
    }),
  });
  return res.ok;
}

async function sendCustomerEmail(p: BusinessInquiryPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;
  const lines = [
    `${p.company}`,
    `${p.name} 様`,
    "",
    "この度はe-CHIROにお問い合わせいただき、誠にありがとうございます。",
    "以下の内容で承りました。内容を確認のうえ、改めてご連絡いたします。",
    "",
    `ご相談内容: ${p.inquiryType}`,
    `従業員数: ${p.employeeCount}`,
    `出社頻度: ${p.officeFrequency}`,
    p.message ? `詳細: ${p.message}` : null,
    "",
    "ご不明な点がございましたら、本メールへの返信にてお気軽にお問い合わせください。",
  ].filter((l) => l !== null);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      from: "e-CHIRO <noreply@mail.e-chiro.site>",
      to: [p.email],
      reply_to: CONTACT_EMAIL,
      subject: "【e-CHIRO】お問い合わせを受け付けました",
      text: lines.join("\n"),
    }),
  });
  return res.ok;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "リクエストの形式が正しくありません。" }, { status: 400 });
  }

  if (!isValidPayload(body)) {
    return NextResponse.json(
      { ok: false, error: "ご相談内容・会社名・ご担当者名・メールアドレス・従業員数・出社頻度は必須です。" },
      { status: 400 }
    );
  }

  // 保存先のテーブルはまだ作っていないため、通知はメールとLINEのみ。
  // どちらか一方が届けば受付成功とする。
  let adminEmailSent = false;
  try {
    adminEmailSent = await sendAdminEmail(body);
    if (!adminEmailSent) console.error("[business-inquiries] admin email failed");
  } catch (e) {
    console.error("[business-inquiries] admin email threw", e);
  }

  let lineSent = false;
  try {
    lineSent = await sendLineNotification(body);
    if (!lineSent) console.error("[business-inquiries] line notification failed");
  } catch (e) {
    console.error("[business-inquiries] line notification threw", e);
  }

  if (!adminEmailSent && !lineSent) {
    return NextResponse.json(
      { ok: false, error: "送信できませんでした。お手数ですが、時間をおいて再度お試しください。" },
      { status: 500 }
    );
  }

  try {
    await sendCustomerEmail(body);
  } catch (e) {
    console.error("[business-inquiries] customer email threw", e);
  }

  return NextResponse.json({ ok: true });
}
