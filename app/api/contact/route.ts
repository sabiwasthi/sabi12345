import { NextResponse } from "next/server";
import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const resendFromEmail = process.env.RESEND_FROM_EMAIL;
const resendToEmail = process.env.RESEND_TO_EMAIL || "sabiwasthi@gmail.com";

export async function POST(request: Request) {
  try {
    if (!resendApiKey || !resendFromEmail) {
      return NextResponse.json(
        {
          error:
            "Email is not configured yet. Add RESEND_API_KEY and RESEND_FROM_EMAIL to your environment variables.",
        },
        { status: 500 },
      );
    }

    const body = (await request.json()) as {
      name?: string;
      contact?: string;
      occupation?: string;
      email?: string;
    };

    const name = body.name?.trim();
    const contact = body.contact?.trim();
    const occupation = body.occupation?.trim();
    const email = body.email?.trim();

    if (!name || !contact || !occupation || !email) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 },
      );
    }

    const resend = new Resend(resendApiKey);

    const { error } = await resend.emails.send({
      from: resendFromEmail,
      to: [resendToEmail],
      replyTo: email,
      subject: `New Free Call Request from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #142013; line-height: 1.6;">
          <h2 style="margin-bottom: 16px;">New Free Call Request</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Contact No.:</strong> ${contact}</p>
          <p><strong>Occupation:</strong> ${occupation}</p>
          <p><strong>Email:</strong> ${email}</p>
        </div>
      `,
      text: [
        "New Free Call Request",
        `Name: ${name}`,
        `Contact No.: ${contact}`,
        `Occupation: ${occupation}`,
        `Email: ${email}`,
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json(
        { error: error.message || "Unable to send email." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong while sending the email." },
      { status: 500 },
    );
  }
}
