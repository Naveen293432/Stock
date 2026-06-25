export const USD_TO_INR_RATE = 83.25;

export const usdToInr = (usdAmount: number): number => {
  if (!Number.isFinite(usdAmount)) return 0;
  return usdAmount * USD_TO_INR_RATE;
};

export const inrToUsd = (inrAmount: number): number => {
  if (!Number.isFinite(inrAmount)) return 0;
  return inrAmount / USD_TO_INR_RATE;
};

export const formatInr = (amountInUsd: number, minimumFractionDigits: number = 2): string => {
  const inrAmount = usdToInr(amountInUsd);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits,
    maximumFractionDigits: minimumFractionDigits,
  }).format(inrAmount);
};

export const formatInrAmount = (amountInInr: number, minimumFractionDigits: number = 2): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits,
    maximumFractionDigits: minimumFractionDigits,
  }).format(amountInInr);
};