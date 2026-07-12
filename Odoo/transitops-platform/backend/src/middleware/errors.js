import { validationResult } from 'express-validator';
export const validate = (req, res, next) => {
  const errors = validationResult(req).array();
  if (errors?.length) return res.status(422).json({ message: 'Validation failed.', errors });
  next();
};
export const notFound = (req, res) => res.status(404).json({ message: 'Route not found.' });
export const errorHandler = (error, req, res, next) => {
  console.error(error);
  if (error.code === 'P2002') return res.status(409).json({ message: `A record with this ${error.meta?.target?.join(', ')} already exists.` });
  if (error.code === 'P2025') return res.status(404).json({ message: 'Requested record was not found.' });
  res.status(error.status || 500).json({ message: error.message || 'An unexpected error occurred.' });
};
