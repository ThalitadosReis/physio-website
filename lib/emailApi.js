import nodemailer from "nodemailer";

const getEmailConfig = () => {
  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  const emailTo = process.env.EMAIL_TO || gmailUser;

  return {
    gmailUser,
    gmailAppPassword,
    emailTo,
  };
};

export const hasEmailConfig = () => {
  const { gmailUser, gmailAppPassword } = getEmailConfig();
  return Boolean(gmailUser && gmailAppPassword);
};

export const createTransporter = () => {
  const { gmailUser, gmailAppPassword } = getEmailConfig();

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });
};

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const isValidEmail = (value = "") =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export const validateBookingPayload = ({
  name,
  email,
  phone,
  service,
  date,
  time,
}) => {
  if (!name?.trim()) return "Name is required.";
  if (!isValidEmail(email)) return "A valid email is required.";
  if (!phone?.trim()) return "Phone is required.";
  if (!service?.trim()) return "Please select a service.";
  if (!date?.trim()) return "Please select a date.";
  if (!time?.trim()) return "Please select a time.";
  return null;
};

export const sendBookingEmail = async ({
  name,
  email,
  phone,
  service,
  date,
  time,
  message,
}) => {
  const validationError = validateBookingPayload({
    name,
    email,
    phone,
    service,
    date,
    time,
  });

  if (validationError) {
    return {
      success: false,
      statusCode: 400,
      message: validationError,
    };
  }

  const { gmailUser, emailTo } = getEmailConfig();

  if (!hasEmailConfig()) {
    return {
      success: true,
      statusCode: 200,
      message:
        "Booking submitted successfully (demo mode - check server console)",
    };
  }

  const safe = Object.fromEntries(
    Object.entries({ name, email, phone, service, date, time, message }).map(
      ([key, value]) => [key, escapeHtml(value ?? "")],
    ),
  );
  const transporter = createTransporter();

  await transporter.sendMail({
    from: gmailUser,
    to: emailTo,
    replyTo: email,
    subject: `Booking Request: ${service.replace(/[\r\n]+/g, " ")}`,
    html: `
      <h2>Booking Request</h2>
      <p><strong>Patient:</strong> ${safe.name}</p>
      <p><strong>Email:</strong> ${safe.email}</p>
      <p><strong>Phone:</strong> ${safe.phone}</p>
      <p><strong>Service:</strong> ${safe.service}</p>
      <p><strong>Preferred Date:</strong> ${safe.date}</p>
      <p><strong>Preferred Time:</strong> ${safe.time}</p>
      ${
        message
          ? `
      <p><strong>Additional Information:</strong></p>
      <div style="background: #f5f5f5; padding: 15px; border-radius: 5px;">
        ${safe.message.replace(/\n/g, "<br>")}
      </div>
      `
          : ""
      }
      <hr>
      <p><small>Booking submitted: ${new Date().toLocaleString()}</small></p>
    `,
  });

  return {
    success: true,
    statusCode: 200,
    message: "Booking request sent successfully!",
  };
};
