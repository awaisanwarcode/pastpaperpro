export const accountCreationSuccessEmail = (name, role, accountType) => {
return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Account Created Successfully</title>
</head>

<body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 0;">
<tr>
<td align="center">

<table width="600" cellpadding="0" cellspacing="0"
style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 10px 25px rgba(0,0,0,.08);">

<tr>
<td style="background:#1d3557;color:#ffffff;padding:30px;text-align:center;">

<h1 style="margin:0;font-size:28px;">
Past Papers
</h1>

<p style="margin-top:8px;font-size:15px;color:#dce7f5;">
Account Approved
</p>

</td>
</tr>

<tr>
<td style="padding:35px;">

<p style="margin-top:0;font-size:16px;color:#333;">
Hello <strong>${name}</strong>,
</p>

<p style="font-size:15px;line-height:1.7;color:#555;">
Congratulations! Your account has been reviewed and approved by the administrator.
You can now sign in and start using Past Papers.
</p>

<table
width="100%"
cellpadding="12"
style="margin:25px 0;border-collapse:collapse;border:1px solid #e5e7eb;">

<tr>
<td style="background:#f8fafc;font-weight:bold;width:45%;">
Role
</td>

<td>
${role}
</td>
</tr>

<tr>
<td style="background:#f8fafc;font-weight:bold;">
Account Type
</td>

<td>
${accountType}
</td>
</tr>

<tr>
<td style="background:#f8fafc;font-weight:bold;">
Status
</td>

<td style="color:#16a34a;font-weight:bold;">
Approved ✓
</td>
</tr>

</table>

<p style="font-size:15px;line-height:1.7;color:#555;">
You can now access all features available for your account type.
</p>

<p style="font-size:15px;line-height:1.7;color:#555;">
Thank you for joining the Past Papers community.
</p>

</td>
</tr>

<tr>
<td
style="
background:#f8fafc;
padding:20px;
text-align:center;
font-size:13px;
color:#777;">

<p style="margin:0;">
We wish you success in your academic journey.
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