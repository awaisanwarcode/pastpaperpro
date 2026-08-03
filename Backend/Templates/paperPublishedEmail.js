export const paperPublishedEmail = (name, paperTitle) => {
return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Paper Published Successfully</title>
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
Paper Published Successfully
</p>

</td>
</tr>

<tr>
<td style="padding:35px;">

<p style="margin-top:0;font-size:16px;color:#333;">
Hello <strong>${name}</strong>,
</p>

<p style="font-size:15px;line-height:1.7;color:#555;">
Great news! Your submitted paper has been reviewed and approved by our administration.
It is now available for students on the platform.
</p>

<table
width="100%"
cellpadding="12"
style="margin:25px 0;border-collapse:collapse;border:1px solid #e5e7eb;">

<tr>
<td style="background:#f8fafc;font-weight:bold;width:45%;">
Paper Title
</td>

<td>
${paperTitle}
</td>
</tr>

<tr>
<td style="background:#f8fafc;font-weight:bold;">
Status
</td>

<td style="color:#16a34a;font-weight:bold;">
Published ✓
</td>
</tr>

</table>

<p style="font-size:15px;line-height:1.7;color:#555;">
Your contribution is now helping students prepare for their exams. Thank you for supporting the academic community.
</p>

<p style="font-size:15px;line-height:1.7;color:#555;">
Keep contributing quality study resources to help even more learners.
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
Thank you for contributing to Past Papers.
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