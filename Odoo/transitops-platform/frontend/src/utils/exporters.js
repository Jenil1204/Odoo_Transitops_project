export const toCsv = (rows = []) => {
  if (rows.length === 0) {
    return '';
  }

  const headers = Object.keys(rows[0]);
  const body = rows.map((row) => headers.map((header) => row[header]).join(','));

  return [headers.join(','), ...body].join('\n');
};
