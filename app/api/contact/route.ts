import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

function buildEmailHtml(data: z.infer<typeof contactSchema>): string {
  const company = data.company ? `<p><strong>Company:</strong> ${escapeHtml(data.company)}</p>` : "";
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Contact Form Submission</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f4f4f5; margin: 0; padding: 32px 16px; }
    .card { background: #ffffff; border-radius: 8px; max-width: 560px; margin: 0 auto; padding: 40px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    .label { font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #71717a; margin-bottom: 4px; }
    .value { font-size: 15px; color: #18181b; margin: 0 0 24px; line-height: 1.6; }
    .message-box { background: #fafafa; border-left: 3px solid #3b82f6; padding: 16px; border-radius: 0 6px 6px 0; }
    .footer { margin-top: 32px; font-size: 12px; color: #a1a1aa; border-top: 1px solid #f4f4f5; padding-top: 16px; }
    h1 { font-size: 20px; font-weight: 700; color: #18181b; margin: 0 0 32px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>New Contact Form Submission</h1>
    <p class="label">Name</p>
    <p class="value">${escapeHtml(data.name)}</p>
    <p class="label">Email</p>
    <p class="value"><a href="mailto:${escapeHtml(data.email)}" style="color:#3b82f6;">${escapeHtml(data.email)}</a></p>
    ${company}
    <p class="label">Message</p>
    <div class="message-box">
      <p class="value" style="margin:0;">${escapeHtml(data.message).replace(/\n/g, "<br />")}</p>
    </div>
    <div class="footer">
      Sent via the contact form on your website.
    </div>
  </div>
</body>
</html>
  `.trim();
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as string;
      if (key) fields[key] = issue.message;
    }
    return NextResponse.json(
      { success: false, error: "Validation failed.", fields },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!toEmail || !fromEmail) {
    console.error("Missing CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL env var");
    return NextResponse.json(
      { success: false, error: "Server configuration error. Please try again later." },
      { status: 500 }
    );
  }

  const subjectParts = [`New message from ${data.name}`];
  if (data.company) subjectParts.push(`at ${data.company}`);

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      reply_to: data.email,
      subject: subjectParts.join(" "),
      html: buildEmailHtml(data),
    });

    if (error) {
      console.error("Resend delivery error:", error);
      return NextResponse.json(
        { success: false, error: "Email delivery failed. Please try again." },
        { status: 500 }
      );
    }
  } catch (err) {
    console.error("Unexpected error sending email:", err);
    return NextResponse.json(
      { success: false, error: "Email delivery failed. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { success: true, message: "Your message has been sent." },
    { status: 200 }
  );
}