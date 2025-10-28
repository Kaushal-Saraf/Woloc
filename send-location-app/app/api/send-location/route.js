import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const body = await req.json();
    const { email, latitude, longitude } = body;

    // 1️⃣ Setup email transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // your Gmail address
        pass: process.env.EMAIL_PASS, // Gmail App Password (not normal password)
      },
    });

    // 2️⃣ Email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "My Current Location 🌍",
      text: `
Here is my current location:

Latitude: ${latitude}
Longitude: ${longitude}

Google Maps: https://maps.google.com/?q=${latitude},${longitude}
      `,
    };

    // 3️⃣ Send mail
    await transporter.sendMail(mailOptions);

    return Response.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error("Error sending email:", error);
    return Response.json({ success: false, message: "Failed to send email." }, { status: 500 });
  }
}
