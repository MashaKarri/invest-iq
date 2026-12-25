const API_URL = "https://api.frankfurter.dev/v2";

export const fetchCurrencyRates = async () => {
  const response = await fetch(`${API_URL}/rates?base=EUR`);

  if (!response.ok) {
    throw new Error("Не вдалося завантажити курси валют");
  }

  const data = await response.json();

  if (!Array.isArray(data) || data.length === 0) {
    throw new Error("Сервер не повернув курси валют");
  }

  const rates = {
    EUR: 1,
  };

  data.forEach(({ quote, rate }) => {
    rates[quote] = rate;
  });

  return {
    rates,
    date: data[0].date,
  };
};
