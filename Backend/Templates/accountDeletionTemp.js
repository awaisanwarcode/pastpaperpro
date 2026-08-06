export const accountDeletionTemp = (name, reason) => {
    return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Account Deleted</title>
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
Account Deletion Notice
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
We regret to inform you that your <strong>Past Papers</strong> account has been permanently deleted by our administration team after careful review.
</p>

<table
width="100%"
cellpadding="12"
style="margin:25px 0;border-collapse:collapse;border:1px solid #e5e7eb;">

<tr>
<td style="background:#f8fafc;font-weight:bold;width:35%;">
Status
</td>

<td style="color:#dc2626;font-weight:bold;">
Account Deleted
</td>
</tr>

<tr>
<td style="background:#f8fafc;font-weight:bold;">
Effective Date
</td>

<td>
${new Date().toLocaleDateString()}
</td>
</tr>

</table>

<p
style="font-size:15px;
font-weight:bold;
color:#333;
margin-bottom:10px;">
Reason for Deletion
</p>

<div
style="
background:#fef2f2;
border:1px solid #fecaca;
border-left:5px solid #dc2626;
border-radius:8px;
padding:18px;
font-size:15px;
line-height:1.7;
color:#7f1d1d;
margin-bottom:30px;">

${reason}

</div>

<p style="font-size:15px;line-height:1.7;color:#555;">
As a result of this action, your account and its associated access have been permanently removed from our platform.
</p>

<p style="font-size:15px;line-height:1.7;color:#555;">
If you believe this action was taken in error or require further clarification, please contact our support team.
</p>

<p style="font-size:15px;line-height:1.7;color:#555;">
Thank you for being a part of the Past Papers community.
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
Need help? Contact our support team if you have any questions regarding this decision.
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