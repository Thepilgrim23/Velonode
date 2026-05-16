import { Resend } from 'resend';
import sgMail from '@sendgrid/mail';

const resend = new Resend(process.env.RESEND_API_KEY || '');
sgMail.setApiKey(process.env.SENDGRID_API_KEY || '');

const templates = {
  registration: {
    subject: 'Welcome to VeloNode',
    preview: 'Your premium fintech onboarding is live.'
  },
  wallet: {
    subject: 'Wallet Linked Successfully',
    preview: 'Your wallet is now connected to VeloNode.'
  },
  fiat: {
    subject: 'Fiat Deposit Initiated',
    preview: 'Your deposit is being verified.'
  },
  withdrawal: {
    subject: 'Withdrawal Request Received',
    preview: 'Your payout is now queued.'
  },
  security: {
    subject: 'Security alert from VeloNode',
    preview: 'Important account activity detected.'
  },
  admin: {
    subject: 'Admin intervention required',
    preview: 'Manual review workflow triggered.'
  }
};

type EmailPayload = {
  subject: string;
  recipient: string;
  message: string;
  type: keyof typeof templates;
};

export async function sendNotificationEmail(payload: EmailPayload) {
  const template = templates[payload.type];
  const html = `
    <div style="background:#06101f;color:#eef8ff;padding:32px;font-family:Inter,sans-serif;">
      <div style="max-width:640px;margin:0 auto;border:1px solid rgba(255,255,255,0.08);border-radius:28px;background:rgba(10,18,38,0.92);box-shadow:0 40px 120px rgba(0,0,0,0.35);padding:32px;">
        <h1 style="color:#00f0ff;font-size:28px;margin-bottom:16px;">${template.subject}</h1>
        <p style="color:#cbd5e1;line-height:1.8;margin-bottom:24px;">${payload.message}</p>
        <a href="https://velonode.app" style="display:inline-block;padding:14px 24px;border-radius:999px;background:linear-gradient(135deg,#00f0ff,#7c5cff);color:#040b16;font-weight:700;text-decoration:none;">Open VeloNode dashboard</a>
        <p style="color:#7c8fa6;font-size:13px;margin-top:28px;">Thank you for trusting VeloNode for premium fintech operations.</p>
      </div>
    </div>
  `;

  if (process.env.RESEND_API_KEY) {
    await resend.emails.send({
      from: process.env.NOTIFICATION_EMAIL || 'no-reply@velonode.app',
      to: payload.recipient,
      subject: template.subject,
      html
    });
  }

  if (process.env.SENDGRID_API_KEY) {
    await sgMail.send({
      to: payload.recipient,
      from: process.env.NOTIFICATION_EMAIL || 'no-reply@velonode.app',
      subject: template.subject,
      html
    });
  }
}
