const stocksData = [
  { stock_name: "EFX", company_name: "Equifax Inc", price: 163.55, currency: "USD", change: "+9.03" },
  { stock_name: "IRM", company_name: "Iron Mountain Inc", price: 33.21, currency: "USD", change: "+1.42" },
  { stock_name: "NTAP", company_name: "NetApp Inc", price: 54.81, currency: "USD", change: "-6.01" },
  { stock_name: "CTL", company_name: "Centurylink Inc", price: 13.79, currency: "USD", change: "-1.37" }
];

const getChangeStyle = (changeStr) => {
  const numericChange = parseFloat(changeStr);
  if (numericChange > 0) {
    return { className: "positive-change", symbol: "▲" };
  } else if (numericChange < 0) {
    return { className: "negative-change", symbol: "▼" };
  }
  return { className: "", symbol: "" };
};

const StocksTable = () => {
  return (
    <div className="stocks-table-wrapper">
      <table className="stocks-table">
        <thead>
          <tr>
            <th>Тикер</th>
            <th>Компания</th>
            <th>Цена</th>
            <th>Изменение</th>
          </tr>
        </thead>
        <tbody>
          {stocksData.map((stock, idx) => {
            const changeStyle = getChangeStyle(stock.change);
            const changeDisplay = `${changeStyle.symbol} ${stock.change}`;
            return (
              <tr key={idx}>
                <td style={{ fontWeight: '600' }}>{stock.stock_name}</td>
                <td>{stock.company_name}</td>
                <td className="price-cell">{stock.price.toFixed(2)} {stock.currency}</td>
                <td>
                  <span className={changeStyle.className}>
                    {changeDisplay}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default StocksTable;