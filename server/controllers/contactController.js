import nodemailer from "nodemailer";
import User from "../models/User.js";

// -------------------------------------------------------------------
// @route   POST /api/contact/:username
// @desc    Send a contact message to the portfolio owner's email
// @access  Public — visitor does not need to be logged in
// -------------------------------------------------------------------
export const sendContactMessage = async (req, res) => {
  const { name, email, message } = req.body;
  const { username } = req.params;

  // Basic validation
  if (!name || !email || !message) {
    return res
      .status(400)
      .json({ message: "Name, email and message are required." });
  }

  // Simple email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return res
      .status(400)
      .json({ message: "Please provide a valid email address." });
  }

  try {
    // Find the portfolio owner by username to get their email address.
    // The visitor never sees this email — the backend reads it and sends to it.
    const owner = await User.findOne({ username }).select("email name");

    if (!owner) {
      return res.status(404).json({ message: "Portfolio not found." });
    }

    // Check that email credentials exist in .env before trying to send
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      // Email not configured — log on the server but return success to visitor
      // so the frontend still works and can be demoed without email setup
      console.warn(
        "Email credentials not set in .env — contact form message was NOT sent."
      );
      console.warn(`Would have sent to: ${owner.email}`);
      console.warn(`From visitor: ${name} <${email}>`);
      console.warn(`Message: ${message}`);

      return res.json({
        message:
          "Message received! (Email delivery not configured on this server.)",
      });
    }

    // Create the nodemailer transporter using Gmail SMTP.
    // Credentials come from .env — never hardcoded.
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Build the email that gets sent to the portfolio owner
    const mailOptions = {
      from: `"CodeFolio Contact" <${process.env.EMAIL_USER}>`,
      to: owner.email,
      replyTo: email,
      subject: `New message from ${name} via your CodeFolio portfolio`,

      text: `
You received a new contact message through your CodeFolio portfolio.

From: ${name}
Email: ${email}

Message:
${message}

---
Sent via CodeFolio — /portfolio/${username}
      `.trim(),

      html: `
        <div style="font-family: sans-serif; max-width: 520px; margin: 0 auto;">
          <h2 style="color: #2563eb;">New Portfolio Contact Message</h2>

          <p>
            You received a message through your
            <strong>CodeFolio</strong> portfolio.
          </p>

          <table style="width:100%; border-collapse: collapse; margin: 16px 0;">
            <tr>
              <td style="padding: 8px; font-weight: bold; color: #555;">
                From
              </td>
              <td style="padding: 8px;">
                ${name}
              </td>
            </tr>

            <tr style="background: #f9fafb;">
              <td style="padding: 8px; font-weight: bold; color: #555;">
                Email
              </td>
              <td style="padding: 8px;">
                <a href="mailto:${email}">${email}</a>
              </td>
            </tr>
          </table>

          <div style="background: #f3f4f6; padding: 16px; border-radius: 8px; margin-top: 12px;">
            <p style="margin: 0; white-space: pre-wrap;">
              ${message}
            </p>
          </div>

          <p style="color: #9ca3af; font-size: 12px; margin-top: 24px;">
            Sent via CodeFolio · /portfolio/${username}
          </p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({
      message: "Your message has been sent successfully!",
    });
  } catch (error) {
    console.error("Contact form error:", error.message);

    res.status(500).json({
      message: "Failed to send message. Please try again later.",
    });
  }
};