import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactNotification({ name, email, organization, message }) {
  return resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL || 'admin@ntiertechnology.com',
    to: process.env.RESEND_NOTIFY_EMAIL || 'admin@ntiertechnology.com',
    subject: `New contact from ${name} — n-Tier`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #1a1917;">
        <h2 style="font-size: 24px; border-bottom: 1px solid #f0ede8; padding-bottom: 10px;">New Consultation Request</h2>
        <p style="margin: 20px 0;"><strong>From:</strong> ${name} (<a href="mailto:${email}">${email}</a>)</p>
        ${organization ? `<p style="margin: 20px 0;"><strong>Organization:</strong> ${organization}</p>` : ''}
        <div style="background-color: #f5f3ef; padding: 20px; border-radius: 4px; margin-top: 20px;">
          <p style="margin: 0; line-height: 1.6;">${message.replace(/\n/g, '<br/>')}</p>
        </div>
        <hr style="border: none; border-top: 1px solid #f0ede8; margin: 30px 0;" />
        <p style="color: #666; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">Submitted via ntiertechnology.com contact form</p>
      </div>
    `
  });
}
