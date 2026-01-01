const BASE_URL = "https://api.coingecko.com/api/v3";
const API_KEY = "CG-Y8TQjYvbdYWtwA5rjvGckdbE";

const getCoinList = (page, currency) => {
  return `${BASE_URL}/coins/markets?vs_currency=${currency}&order=market_cap_des&per_page=20&page=${page}&x_cg_demo_api_key=${API_KEY}`;
};

const searchCoin = (text) =>
  `${BASE_URL}/search?query=${text}&x_cg_demo_api_key=${API_KEY}`;

const marketChart = (coin) =>
  `${BASE_URL}/coins/${coin}/market_chart?vs_currency=usd&days=7`;

export { getCoinList, searchCoin, marketChart };
