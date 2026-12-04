import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "matchonovsobirjon0@gmail.com",
    pass: process.env.PASS,
  },
});

export const sentCode = async (email: string, code: string) => {
  await transporter.sendMail({
    subject: "Blog",
    from: "matchonovsobirjon0@gmail.com",
    to: email,
    html: `
    <h1>Tasdiqlash kodi: <b>${code}</b></h1>
    `,
  });
};
