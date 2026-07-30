import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma.js';

export async function authenticateJWT(req, res, next) {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (!token) return res.status(401).json({ message: 'Authentication required.' });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await prisma.user.findUnique({ where: { id: payload.userId }, include: { role: true } });
    if (!user) return res.status(401).json({ message: 'User no longer exists.' });
    req.user = { userId: user.id, email: user.email, role: user.role.name };
    next();
  } catch { return res.status(401).json({ message: 'Invalid or expired access token.' }); }
}
export const authorizeRoles = (...roles) => (req, res, next) => roles.includes(req.user.role) ? next() : res.status(403).json({ message: 'Insufficient permissions.' });
