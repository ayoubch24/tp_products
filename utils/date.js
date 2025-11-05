export const isExpired = (expiryDate) => {
  const today = new Date();
  const expiry = new Date(expiryDate);
  return expiry < today;
};
