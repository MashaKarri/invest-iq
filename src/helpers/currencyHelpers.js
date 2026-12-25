export const convertCurrency = (amount, fromCurrency, toCurrency, rates) => {
  if (fromCurrency === toCurrency) return amount;

  const fromRate = rates[fromCurrency];
  const toRate = rates[toCurrency];

  if (
    typeof fromRate !== "number" ||
    typeof toRate !== "number" ||
    fromRate <= 0 ||
    toRate <= 0
  ) {
    return null;
  }

  return (amount / fromRate) * toRate;
};

export const formatCurrency = (amount, currency) => {
  if (amount === null || amount === undefined) {
    return "—";
  }

  return new Intl.NumberFormat("uk-UA", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};
