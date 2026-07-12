export const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

export const formatDistance = (value) => `${value.toLocaleString()} km`;

export const formatFuelEfficiency = (value) =>
  value > 0 ? `${value.toFixed(1)} km/L` : 'N/A';

export const formatKilograms = (value) => `${value.toLocaleString()} kg`;
