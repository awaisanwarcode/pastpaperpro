export const newPaperUploadEmail = (paper) => {
    return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>New Paper Uploaded</title>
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
New Paper Uploaded
</p>

</td>
</tr>

<tr>
<td style="padding:35px;">

<p style="margin-top:0;font-size:16px;color:#333;">
Hello <strong>Super Admin</strong>,
</p>

<p style="font-size:15px;line-height:1.7;color:#555;">
A new paper has been uploaded and is now live on the platform. Details are listed below.
</p>

<table
width="100%"
cellpadding="12"
style="margin:25px 0;border-collapse:collapse;border:1px solid #e5e7eb;">

<tr>
<td style="background:#f8fafc;font-weight:bold;width:40%;">Subject</td>
<td>${paper.subject}</td>
</tr>

<tr>
<td style="background:#f8fafc;font-weight:bold;">Course Code</td>
<td>${paper.code}</td>
</tr>

<tr>
<td style="background:#f8fafc;font-weight:bold;">Discipline</td>
<td>${paper.discipline}</td>
</tr>

<tr>
<td style="background:#f8fafc;font-weight:bold;">Semester</td>
<td>${paper.semester}</td>
</tr>

<tr>
<td style="background:#f8fafc;font-weight:bold;">Academic Year</td>
<td>${paper.year}</td>
</tr>

<tr>
<td style="background:#f8fafc;font-weight:bold;">Paper Type</td>
<td>${paper.type}</td>
</tr>

<tr>
<td style="background:#f8fafc;font-weight:bold;">Teacher</td>
<td>${paper.teacher}</td>
</tr>

<tr>
<td style="background:#f8fafc;font-weight:bold;">Contributor</td>
<td>${paper.contributor}</td>
</tr>

<tr>
<td style="background:#f8fafc;font-weight:bold;">File Type</td>
<td>${paper.paperFileType === "pdf" ? "PDF" : "Image"}</td>
</tr>

</table>

<p style="font-size:15px;line-height:1.7;color:#555;">
You can review or remove this paper from the Super Admin dashboard.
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
This is an automated notification from Past Papers.
</p>

<p style="margin-top:10px;">
&copy; ${new Date().getFullYear()} Past Papers. All rights reserved.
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
