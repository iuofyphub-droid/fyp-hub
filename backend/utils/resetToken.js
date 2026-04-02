import crypto from 'crypto';

export const generateResetToken = () => {
  // Generate a secure random token
  const token = crypto.randomBytes(32).toString('hex');
  
  // Hash the token to store in database
  const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
  
  return {
    token, // Send this to user
    hashedToken // Store this in database
  };
};

export const verifyResetToken = (token) => {
  // Hash the provided token to compare with stored hash
  return crypto.createHash('sha256').update(token).digest('hex');
};
