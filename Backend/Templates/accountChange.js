export const changeAccountTypeEmail = (name, otp, newRole, newAccountType) => {
    return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Account Change Verification</title>
</head>

<body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 0;">
<tr>
<td align="center">

<table width="600" cellpadding="0" cellspacing="0"
style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 10px 25px rgba(0,0,0,.08);">

<!-- Header -->
<tr>
<td
style="background:#1d3557;color:#ffffff;padding:30px;text-align:center;">

<h1 style="margin:0;font-size:28px;">
Past Papers
</h1>

<p style="margin-top:8px;font-size:15px;color:#dce7f5;">
Account Change Verification
</p>

</td>
</tr>

<!-- Body -->
<tr>
<td style="padding:35px;">

<p style="margin-top:0;font-size:16px;color:#333;">
Hello <strong>${name}</strong>,
</p>

<p style="font-size:15px;line-height:1.7;color:#555;">
We received a request to update your account settings.
Please verify this request before we apply the changes.
</p>

<table
width="100%"
cellpadding="12"
style="margin:25px 0;border-collapse:collapse;border:1px solid #e5e7eb;">

<tr>
<td style="background:#f8fafc;font-weight:bold;width:45%;">
New Role
</td>

<td>
${newRole}
</td>
</tr>

<tr>
<td style="background:#f8fafc;font-weight:bold;">
New Account Type
</td>

<td>
${newAccountType}
</td>
</tr>

</table>

<p
style="text-align:center;font-size:14px;color:#666;margin-bottom:10px;">
Your Verification Code
</p>

<div
style="
background:#f4f7fb;
border:2px dashed #1d3557;
border-radius:10px;
padding:18px;
font-size:32px;
font-weight:bold;
letter-spacing:8px;
text-align:center;
color:#1d3557;
margin-bottom:30px;">
${otp}
</div>

<p style="font-size:15px;line-height:1.7;color:#555;">
Enter this verification code in the application to confirm your account change request.
</p>

<p style="font-size:15px;line-height:1.7;color:#555;">
If you did not request this change, simply ignore this email. Your account will remain unchanged.
</p>

</td>
</tr>

<!-- Footer -->
<tr>
<td
style="
background:#f8fafc;
padding:20px;
text-align:center;
font-size:13px;
color:#777;">

<p style="margin:0;">
This verification code will expire shortly for your security.
</p>

<p style="margin-top:10px;">
© ${new Date().getFullYear()} Past Papers. All rights reserved.
</p>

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