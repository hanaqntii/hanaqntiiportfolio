import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, message, website } = await req.json();

    if (website) return new Response("ok", { status: 200 });

    if (!name || !email || !message)
      return new Response("Missing fields", { status: 400 });

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST!,
      port: Number(process.env.SMTP_PORT || 465),
      secure: true,
      auth: { user: process.env.SMTP_USER!, pass: process.env.SMTP_PASS! },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER!}>`,
      to: process.env.CONTACT_TO!,
      replyTo: email,
      subject: `New message from ${name}`,
      text: message,
      html: `<p><b>Name:</b> ${name}</p>
             <p><b>Email:</b> ${email}</p>
             <p><b>Message:</b></p><p>${message.replace(/\n/g, "<br/>")}</p>`,
    });

    return Response.json({ ok: true });
  } catch (e) {
    console.error(e);
    return new Response("Server error", { status: 500 });
  }
}