# Gmail SMTP Configuration Guide

## Overview
The IUO FYP Hub now supports sending password reset emails via Gmail SMTP. This guide walks you through setting up Gmail authentication.

## Prerequisites
- Gmail account (Google Account)
- Access to Gmail settings
- 2-Step Verification enabled on your Gmail account

## Step-by-Step Setup

### 1. Enable 2-Step Verification on Your Gmail Account

1. Go to [Google Account Security Settings](https://myaccount.google.com/security)
2. Look for "How you sign in to Google" section
3. Click on **"2-Step Verification"**
4. Follow the prompts to enable 2-Step Verification
5. You'll need to verify with your phone number

### 2. Generate an App Password

Once 2-Step Verification is enabled:

1. Go back to [Google Account Security Settings](https://myaccount.google.com/security)
2. Look for **"App passwords"** (this option only appears if 2-Step Verification is enabled)
3. Select:
   - **App**: Mail
   - **Device**: Windows (or your device type)
4. Click **"Generate"**
5. Google will show you a **16-character password** that looks like: `abcd efgh ijkl mnop`

### 3. Update Your .env File

In your backend `.env` file, add or update these values:

```env
# Email Configuration (Gmail SMTP)
GMAIL_EMAIL=your-actual-email@gmail.com
GMAIL_APP_PASSWORD=abcdefghijklmnop
```

**Important:**
- Replace `your-actual-email@gmail.com` with your actual Gmail address
- Use the **16-character app password** (without spaces)
- Do NOT use your regular Gmail password here

### 4. Test the Configuration

1. Restart your backend server (if already running)
2. Look for this message in your terminal:
   ```
   ✓ Gmail SMTP ready to send emails
   ```

3. Try the forgot password flow:
   - Go to login page → "Forgot password?"
   - Enter an email address
   - Check that email inbox for the reset link

## Troubleshooting

### "Gmail configuration error"
- **Cause**: Incorrect Gmail credentials
- **Solution**: Double-check that you're using:
  - The correct Gmail address
  - A valid 16-character App Password (not your regular password)
  - Make sure 2-Step Verification is enabled

### "Connection timeout"
- **Cause**: Internet connectivity or Gmail server issues
- **Solution**: 
  - Check your internet connection
  - Try again in a few moments
  - Gmail servers usually respond within seconds

### "Less secure app access" error
- **Cause**: Using old authentication method
- **Solution**: 
  - Use the App Password method (this guide)
  - Never use "Less secure app" mode with modern Gmail

### Links still showing in console
- **Cause**: Email failed to send (graceful fallback)
- **Solution**: Check the console error message and this guide above

## Email Templates

The system includes professionally formatted HTML emails for:
- ✅ **Password Reset Emails**: Includes reset link and 24-hour expiration notice
- ✅ **Welcome Emails**: Optional, can be enabled during registration

## Security Notes

✅ **App Passwords are secure because:**
- They only work with email (SMTP)
- They only work from authorized apps
- They can be revoked at any time
- Your main Gmail password stays private
- Each app can have its own password

✅ **Your app password in .env is safe because:**
- .env file is in .gitignore (not committed to git)
- It's only stored locally on your machine
- In production, use environment variables in your hosting platform

## Production Deployment

When deploying to production:

1. **Remove from .env**: Delete the .env file before deploying
2. **Use Platform Secrets**: Set environment variables in your hosting platform:
   - Heroku: Config Vars
   - AWS: Systems Manager Parameter Store
   - Azure: Key Vault
   - Railway/Render: Environment Variables
3. **Alternative Email Providers**: Consider these for higher volume:
   - SendGrid (free tier: 100 emails/day)
   - Mailgun (free tier with sandbox domain)
   - AWS SES (900 emails/day free in first year)

## Disable Email (Fallback to Console)

If you want to temporarily disable email and see links in console:
1. Comment out or remove `GMAIL_EMAIL` and `GMAIL_APP_PASSWORD` from .env
2. The system will automatically log links to console instead
3. Useful for development/testing

## Need Help?

If you encounter issues:
1. Check that 2-Step Verification is enabled
2. Verify the App Password is correct (16 characters)
3. Make sure the Gmail address in .env matches the account you created the App Password for
4. Check backend console for specific error messages
5. Ensure internet connection is working
