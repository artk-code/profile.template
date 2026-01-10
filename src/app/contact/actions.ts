'use server';

export interface ContactFormState {
  success: boolean;
  error?: string;
  message?: string;
}

export async function submitContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const subject = formData.get('subject') as string;
  const message = formData.get('message') as string;
  const turnstileToken = formData.get('cf-turnstile-response') as string;

  // Validate required fields
  if (!name || !email || !subject || !message) {
    return { success: false, error: 'Please fill in all fields.' };
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, error: 'Please enter a valid email address.' };
  }

  // Verify Cloudflare Turnstile token
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret && turnstileToken) {
    try {
      const verifyResponse = await fetch(
        'https://challenges.cloudflare.com/turnstile/v0/siteverify',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            secret: turnstileSecret,
            response: turnstileToken,
          }),
        }
      );

      const verifyResult = await verifyResponse.json();
      if (!verifyResult.success) {
        return { success: false, error: 'Captcha verification failed. Please try again.' };
      }
    } catch {
      return { success: false, error: 'Captcha verification failed. Please try again.' };
    }
  }

  // Send email via Resend
  const resendApiKey = process.env.RESEND_API_KEY;
  // Set CONTACT_EMAIL in your .env file to receive form submissions
  const contactEmail = process.env.CONTACT_EMAIL || 'your-email@example.com';

  if (resendApiKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: 'Contact Form <onboarding@resend.dev>',
          to: contactEmail,
          reply_to: email,
          subject: `[Contact] ${subject}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
            <h3>Message:</h3>
            <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
          `,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        console.error('Resend error:', error);
        return { success: false, error: 'Failed to send message. Please try again later.' };
      }
    } catch (err) {
      console.error('Email send error:', err);
      return { success: false, error: 'Failed to send message. Please try again later.' };
    }
  } else {
    // Log to console if no email service configured
    console.log('=== New Contact Form Submission ===');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Subject:', subject);
    console.log('Message:', message);
    console.log('===================================');
  }

  return {
    success: true,
    message: 'Thanks for reaching out! I\'ll get back to you soon.',
  };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
