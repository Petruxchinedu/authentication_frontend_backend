import sgMail from "@sendgrid/mail";

const apiKey = process.env.SENDGRID_API_KEY;

if (!process.env.SENDGRID_API_KEY) {
  console.warn("⚠️ SENDGRID_API_KEY not found. Emails will fail.");
} else {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

sgMail.setApiKey(apiKey);

export const sendVerificationEmail = async (email, token) => {
  const verificationLink = `${process.env.FRONTEND_URL}/verify-email?token=${token}`;

  const msg = {
    to: email,
    from: "dominicpeter494@gmail.com",
    subject: "Email Verification",
    html: `
      <h1>Email Verification</h1>
      <p>Please click the link below to verify your email address:</p>
      <a href="${verificationLink}">Verify Email</a>
    `,
  };

  await sgMail.send(msg);
};
