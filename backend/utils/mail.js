import nodemailer from 'nodemailer';

// Create Gmail transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_EMAIL,
    pass: process.env.GMAIL_APP_PASSWORD // Use App Password, not regular password
  }
});

// Verify connection on startup (optional, remove in production if causes issues)
transporter.verify((error, success) => {
  if (error) {
    console.log('Gmail configuration error:', error.message);
  } else {
    console.log('✓ Gmail SMTP ready to send emails');
  }
});

/**
 * Send password reset email
 * @param {string} email - Recipient email
 * @param {string} resetLink - Password reset link
 * @returns {Promise}
 */
export const sendPasswordResetEmail = async (email, resetLink) => {
  try {
    const subject = 'IUO FYP Hub - Password Reset Request';
    
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 500px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #003d9e 0%, #003380 100%); color: white; padding: 30px; border-radius: 8px 8px 0 0; text-align: center; }
            .header h1 { margin: 0; font-size: 24px; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .button { display: inline-block; background: linear-gradient(135deg, #003d9e 0%, #003380 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
            .warning { background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0; border-radius: 4px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>IUO FYP Hub</h1>
            </div>
            <div class="content">
              <h2>Password Reset Request</h2>
              <p>Hello,</p>
              <p>We received a request to reset the password for your IUO FYP Hub account. Click the button below to create a new password:</p>
              
              <center>
                <a href="${resetLink}" class="button">Reset Password</a>
              </center>
              
              <p>Or copy and paste this link in your browser:</p>
              <p style="word-break: break-all; background: #fff; padding: 10px; border-left: 4px solid #003d9e;">
                <code>${resetLink}</code>
              </p>
              
              <div class="warning">
                <strong>⏱️ Link Expiration:</strong> This password reset link will expire in 24 hours.
              </div>
              
              <p><strong>Didn't request this?</strong> If you didn't request a password reset, please ignore this email. Your account remains secure.</p>
              
              <p>Best regards,<br>IUO FYP Hub Team</p>
            </div>
            <div class="footer">
              <p>&copy; 2026 Igbinedion University FYP Hub. All rights reserved.</p>
              <p>This is an automated email. Please do not reply to this message.</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const mailOptions = {
      from: `IUO FYP Hub <${process.env.GMAIL_EMAIL}>`,
      to: email,
      subject: subject,
      html: htmlContent
    };

    const result = await transporter.sendMail(mailOptions);
    console.log(`✓ Password reset email sent to ${email}`);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('Error sending password reset email:', error.message);
    throw new Error('Failed to send password reset email');
  }
};

/**
 * Send welcome email (optional)
 * @param {string} email - Recipient email
 * @param {string} firstName - User's first name
 * @returns {Promise}
 */
export const sendWelcomeEmail = async (email, firstName) => {
  try {
    const subject = 'Welcome to IUO FYP Hub';
    
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 500px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #003d9e 0%, #003380 100%); color: white; padding: 30px; border-radius: 8px 8px 0 0; text-align: center; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .button { display: inline-block; background: linear-gradient(135deg, #003d9e 0%, #003380 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Welcome to IUO FYP Hub!</h1>
            </div>
            <div class="content">
              <h2>Hello ${firstName},</h2>
              <p>Your account has been successfully created. You can now access the IUO FYP Hub platform to manage your final year project.</p>
              
              <center>
                <a href="http://localhost:3000/dashboard" class="button">Go to Dashboard</a>
              </center>
              
              <p><strong>What you can do:</strong></p>
              <ul>
                <li>Upload and manage your FYP project</li>
                <li>Track project approval status</li>
                <li>Communicate with administrators</li>
                <li>Access project resources</li>
              </ul>
              
              <p>If you have any questions, please contact the FYP coordinator.</p>
              
              <p>Best regards,<br>IUO FYP Hub Team</p>
            </div>
            <div class="footer">
              <p>&copy; 2026 Igbinedion University FYP Hub. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const mailOptions = {
      from: `IUO FYP Hub <${process.env.GMAIL_EMAIL}>`,
      to: email,
      subject: subject,
      html: htmlContent
    };

    await transporter.sendMail(mailOptions);
    console.log(`✓ Welcome email sent to ${email}`);
    return { success: true };
  } catch (error) {
    console.error('Error sending welcome email:', error.message);
    // Don't throw - optional email, shouldn't block registration
    return { success: false, error: error.message };
  }
};
