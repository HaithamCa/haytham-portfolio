import { NextResponse } from "next/server";

/**
 * Zoho Mail Contact API Endpoint
 *
 * Uses Zoho Mail API when ZOHO_ACCESS_TOKEN & ZOHO_ACCOUNT_ID are configured,
 * or instructs the client form to fall back to mailto:hytham@hythink.ca.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body ?? {};

    if (!name || !email || !message) {
      return NextResponse.json(
        { delivered: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const zohoToken = process.env.ZOHO_MAIL_ACCESS_TOKEN;
    const zohoAccountId = process.env.ZOHO_MAIL_ACCOUNT_ID;
    const zohoFromEmail = process.env.ZOHO_MAIL_USER || "hytham@hythink.ca";

    if (zohoToken && zohoAccountId) {
      const zohoResponse = await fetch(
        `https://mail.zoho.com/api/accounts/${zohoAccountId}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Zoho-oauthtoken ${zohoToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fromAddress: zohoFromEmail,
            toAddress: zohoFromEmail,
            subject: `[hythink.ca] New Inquiry from ${name} (${email})`,
            content: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
            mailFormat: "plaintext",
          }),
        }
      );

      if (zohoResponse.ok) {
        return NextResponse.json({ delivered: true });
      }
    }

    return NextResponse.json({ delivered: false, fallback: "mailto" });
  } catch {
    return NextResponse.json(
      { delivered: false, fallback: "mailto" },
      { status: 200 }
    );
  }
}
