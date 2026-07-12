import jwt from 'jsonwebtoken';
const payloadFor = (user) => ({ userId: user.id, email: user.email, role: user.role.name });
export const issueTokens = (user) => ({
  accessToken: jwt.sign(payloadFor(user), process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '15m' }),
  refreshToken: jwt.sign(payloadFor(user), process.env.JWT_SECRET, { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' }),
});
