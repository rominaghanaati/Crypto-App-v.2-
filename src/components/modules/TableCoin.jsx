import { RotatingLines } from "react-loader-spinner";
import { marketChart } from "../../services/cryptoApi";

import chartUp from "../../assets/chart-up.svg";
import chartDown from "../../assets/chart-down.svg";

import styles from "./TableCoin.module.css";

function TableCoin({ coins, isLoading, currency, setChart }) {
  return (
    <div className={styles.container}>
      {isLoading ? (
        <RotatingLines strokeColor="#3874ff" strokeWidth="2" />
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Coin</th>
              <th>Name</th>
              <th>Price</th>
              <th>24h</th>
              <th>Total Volume</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {coins.map((coin) => (
              <TableRow
                coin={coin}
                currency={currency}
                key={coin.id}
                setChart={setChart}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TableCoin;

const TableRow = ({ coin, currency, setChart }) => {
  const {
    id,
    image,
    symbol,
    name,
    current_price,
    price_change_percentage_24h: price_change,
    total_volume,
  } = coin;

  const priceChangeValue = price_change ?? 0;
  const currentPriceValue = current_price ?? 0;
  const totalVolumeValue = total_volume ?? 0;

  const showHandler = async () => {
    try {
      const res = await fetch(marketChart(id));
      const json = await res.json();
      setChart({ ...json, coin: coin });
    } catch (error) {
      setChart(null);
    }
  };

  return (
    <tr>
      <td>
        <div className={styles.symbol} onClick={showHandler}>
          <img src={image} alt="" />
          <span>{symbol.toUpperCase()}</span>
        </div>
      </td>
      <td>{name}</td>
      <td>
        {currency === "usd" && "$ "} {currency === "eur" && "€ "}
        {currency === "jpy" && "¥ "}
        {currentPriceValue.toLocaleString()}
      </td>
      <td className={priceChangeValue > 0 ? styles.success : styles.error}>
        {priceChangeValue.toFixed(2)}%
      </td>
      <td>{totalVolumeValue.toLocaleString()}</td>
      <td>
        <img src={priceChangeValue > 0 ? chartUp : chartDown} alt={name} />
      </td>
    </tr>
  );
};
