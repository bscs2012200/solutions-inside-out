import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { name, email, message } = await req.json();

    console.log("===== ENV DEBUG START =====");
    console.log("GMAIL_USER:", process.env.GMAIL_USER);
    console.log(
      "GMAIL_APP_PASSWORD:",
      process.env.GMAIL_APP_PASSWORD ? "FOUND" : "MISSING"
    );
    console.log(
      "GMAIL_APP_PASSWORD_LENGTH:",
      process.env.GMAIL_APP_PASSWORD
        ? process.env.GMAIL_APP_PASSWORD.length
        : 0
    );
    console.log("===== ENV DEBUG END =====");

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Solutions Inside Out Form" <${process.env.GMAIL_USER}>`,
      to: "solutionsio.pk@gmail.com",
      replyTo: email,
      subject: `New Project Inquiry from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 24px;">
          <h2>New Project Inquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <div style="margin-top: 10px; padding: 16px; background: #f5f5f5; border-radius: 10px; line-height: 1.6;">
            ${message}
          </div>
        </div>
      `,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("CONTACT_FORM_ERROR:", error);

    return Response.json(
      { success: false, error: "Failed to send email" },
      { status: 500 }
    );
  }
}