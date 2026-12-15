
type ProjectEmail = {
  id: string;
  customerEmail: string;
  customerName: string;
  subject?: string;
};

export async function sendProjectEmails(
  env: { BREVO_API_KEY?: string },
  project: ProjectEmail,
) {
  const apiKey = env.BREVO_API_KEY;

  if (!apiKey) {
    console.error('[Brevo] BREVO_API_KEY is missing.');
    return;
  }

  const sendEmail = async (
    to: string,
    subject: string,
    htmlContent: string,
  ) => {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': apiKey,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        sender: {
          name: '8pix Creative',
          email: 'info@8pixcreative.org',
        },
        to: [{ email: to }],
        subject,
        htmlContent,
      }),
    });

    if (!response.ok) {
      throw new Error(`Brevo returned status ${response.status}`);
    }
  };

  const safeName = project.customerName.replace(/[<>&"]/g, '');
  const safeId = project.id.replace(/[^a-zA-Z0-9-]/g, '');

  const results = await Promise.allSettled([
    sendEmail(
      'info@8pixcreative.org',
      `New editing request — ${safeId}`,
      `<h2>New project submission</h2>
       <p><strong>Customer:</strong> ${safeName}</p>
       <p><strong>Email:</strong> ${project.customerEmail}</p>
       <p><strong>Reference:</strong> ${safeId}</p>
       <p>Log in to your project system to review the submission.</p>`,
    ),
    sendEmail(
      project.customerEmail,
      'We received your project request | 8pix Creative',
      `<h2>Thank you, ${safeName}!</h2>
       <p>We have successfully received your project submission.</p>
       <p>Your reference number is <strong>${safeId}</strong>.</p>
       <p>Our team will review your request and get back to you.</p>
       <p>8pix Creative</p>`,
    ),
  ]);

  for (const result of results) {
    if (result.status === 'rejected') {
      console.error('[Brevo] Email delivery request failed:', result.reason);
    }
  }
}
