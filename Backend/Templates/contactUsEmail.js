export const contactUsEmail = (
    name,
    email,
    category,
    subject,
    message
) => {
    return `
<!DOCTYPE html>
<html>

<head>
<meta charset="UTF-8">
<title>New Contact Request</title>
</head>

<body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 0;">
<tr>
<td align="center">

<table
width="650"
cellpadding="0"
cellspacing="0"
style="
background:#ffffff;
border-radius:12px;
overflow:hidden;
box-shadow:0 10px 25px rgba(0,0,0,.08);
">

<!-- Header -->

<tr>
<td
style="
background:#1d3557;
padding:30px;
text-align:center;
color:#ffffff;
">

<h1 style="margin:0;font-size:28px;">
PastPapers Pro
</h1>

<p style="margin-top:8px;font-size:15px;color:#dce7f5;">
New Contact & Feedback Submission
</p>

</td>
</tr>

<!-- Body -->

<tr>
<td style="padding:35px;">

<p style="margin-top:0;font-size:16px;color:#333;">
A new feedback message has been submitted through the
<strong>Contact Us</strong> page.
</p>

<table
width="100%"
cellpadding="12"
style="
margin:25px 0;
border-collapse:collapse;
border:1px solid #e5e7eb;
">

<tr>
<td style="background:#f8fafc;font-weight:bold;width:35%;">
Full Name
</td>

<td>
${name}
</td>
</tr>

<tr>
<td style="background:#f8fafc;font-weight:bold;">
Email Address
</td>

<td>
${email}
</td>
</tr>

<tr>
<td style="background:#f8fafc;font-weight:bold;">
Category
</td>

<td>
${category}
</td>
</tr>

<tr>
<td style="background:#f8fafc;font-weight:bold;">
Subject
</td>

<td>
${subject}
</td>
</tr>

</table>

<h3
style="
margin-bottom:12px;
color:#1d3557;
">
Message
</h3>

<div
style="
background:#f8fafc;
border-left:4px solid #2563eb;
padding:18px;
border-radius:8px;
font-size:15px;
line-height:1.8;
color:#555;
white-space:pre-wrap;
">
${message}
</div>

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
color:#777;
">

<p style="margin:0;">
This email was automatically generated from the
<strong>PastPapers Pro Contact & Feedback Form</strong>.
</p>

<p style="margin-top:10px;">
© ${new Date().getFullYear()} PastPapers Pro. All rights reserved.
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