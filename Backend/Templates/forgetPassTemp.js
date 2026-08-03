export const resetPasswordTemplate = (name, otp) => {
    return `
<!DOCTYPE html>
<html>

<head>
    <meta charset="UTF-8">
    <title>Reset Your Password</title>
</head>

<body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,Helvetica,sans-serif;">

    <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 0;background:#f4f7fb;">
        <tr>
            <td align="center">

                <table width="600" cellpadding="0" cellspacing="0"
                    style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 25px rgba(0,0,0,.08);">

                    <!-- Header -->

                    <tr>
                        <td align="center"
                            style="background:#2563eb;padding:35px 20px;color:#ffffff;">

                            <h1 style="margin:0;font-size:28px;">
                                Past Papers
                            </h1>

                            <p style="margin-top:10px;font-size:15px;">
                                Password Reset Request
                            </p>

                        </td>
                    </tr>

                    <!-- Body -->

                    <tr>
                        <td style="padding:40px 35px;color:#334155;">

                            <h2 style="margin-top:0;">
                                Hello ${name},
                            </h2>

                            <p style="font-size:16px;line-height:1.8;">
                                We received a request to reset your account password.
                                Use the verification code below to continue.
                            </p>

                            <div
                                style="margin:35px 0;text-align:center;background:#eff6ff;border:2px dashed #2563eb;padding:22px;border-radius:10px;">

                                <span
                                    style="font-size:34px;font-weight:bold;letter-spacing:8px;color:#2563eb;">
                                    ${otp}
                                </span>

                            </div>

                            <p style="font-size:15px;line-height:1.8;">
                                This OTP is valid for
                                <strong>10 minutes</strong>.
                            </p>

                            <p style="font-size:15px;line-height:1.8;">
                                If you didn't request a password reset, you can safely ignore this email.
                                Your password will remain unchanged.
                            </p>

                            <hr style="margin:35px 0;border:none;border-top:1px solid #e2e8f0;">

                            <p style="font-size:14px;color:#64748b;">
                                For security reasons, never share this OTP with anyone.
                                Our team will never ask you for your verification code.
                            </p>

                        </td>
                    </tr>

                    <!-- Footer -->

                    <tr>
                        <td align="center"
                            style="padding:20px;background:#f8fafc;color:#64748b;font-size:13px;">

                            © ${new Date().getFullYear()} Past Papers. All rights reserved.

                        </td>
                    </tr>

                </table>

            </td>
        </tr>
    </table>

</body>

</html>
`;
};