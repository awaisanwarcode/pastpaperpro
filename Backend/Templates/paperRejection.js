export const paperRejectionTemp = (name, subject, reason) => {
    return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Past Paper Rejected</title>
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
Past Paper Submission Review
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
Thank you for contributing to <strong>Past Papers</strong>.
We sincerely appreciate your effort in helping students by sharing study resources.
</p>

<p style="font-size:15px;line-height:1.7;color:#555;">
After reviewing your submitted paper, we're sorry to inform you that it could not be approved at this time.
</p>

<table
width="100%"
cellpadding="12"
style="margin:25px 0;border-collapse:collapse;border:1px solid #e5e7eb;">

<tr>
<td style="background:#f8fafc;font-weight:bold;width:35%;">
Subject
</td>

<td>
${subject}
</td>
</tr>

<tr>
<td style="background:#f8fafc;font-weight:bold;">
Status
</td>

<td style="color:#dc2626;font-weight:bold;">
Rejected
</td>
</tr>

</table>

<p
style="font-size:15px;
font-weight:bold;
color:#333;
margin-bottom:10px;">
Reason for Rejection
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
You can make the necessary corrections based on the feedback above and submit the paper again for review.
</p>

<p style="font-size:15px;line-height:1.7;color:#555;">
We look forward to receiving your updated submission and appreciate your continued support of the Past Papers community.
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
Need help? Contact our support team if you have any questions regarding this review.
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