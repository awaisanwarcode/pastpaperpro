import nodeMailer from "nodemailer";
// To access to the values of keys(user , pass) of auth of transporter.
// const testAccount = await nodeMailer.createTestAccount();
const transporter = nodeMailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

export const sendEmail = async ({ to, subject, html }) => {
    const res = await transporter.sendMail({
        from: `'PastPaper Pro' < ${process.env.SMTP_USER} >`,
        to,
        subject,
        html
    });
    // Code that help to know that the email is sent to the user.
    const sentMsg = nodeMailer.getTestMessageUrl(res);
}