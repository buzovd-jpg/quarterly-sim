import { useState } from 'react';
import './App.css';

function App() {
  // theme
  const [theme, setTheme] = useState('light');

  // state for the game
  const [cash, setCash] = useState(1000000);
  const [engineers, setEngineers] = useState(4);
  const [sales, setSales] = useState(2);
  const [revenue, setRevenue] = useState(250000);
  const [netIncome, setNetIncome] = useState(50000);

  // decision inputs
  const [price, setPrice] = useState(120);
  const [newEngineers, setNewEngineers] = useState(1);
  const [newSales, setNewSales] = useState(1);
  const [salaryPercent, setSalaryPercent] = useState(100);

  function runQuarter() {
    // very simple fake logic (does NOT have to be perfect)
    const totalEngineers = engineers + Number(newEngineers);
    const totalSales = sales + Number(newSales);

    const priceNumber = Number(price);
    const salaryFactor = Number(salaryPercent) / 100;

    const estimatedRevenue = priceNumber * totalSales * 1000; // fake formula
    const payroll = (totalEngineers + totalSales) * 20000 * salaryFactor; // fake formula
    const newNetIncome = estimatedRevenue - payroll;
    const newCash = cash + newNetIncome;

    setEngineers(totalEngineers);
    setSales(totalSales);
    setRevenue(estimatedRevenue);
    setNetIncome(newNetIncome);
    setCash(newCash);
  }

  const cashFormatted = cash.toLocaleString();
  const revenueFormatted = revenue.toLocaleString();
  const netIncomeFormatted = netIncome.toLocaleString();

  const appClassName = theme === 'dark' ? 'app theme-dark' : 'app';

  return (
    <div className={appClassName}>
      <header className="nav">
        <div className="logo">Quarterly</div>
        <div className="period">Year 1 · Quarter 1</div>
        <div className="cash">Cash: {cashFormatted}</div>
        <div
          className="theme-toggle"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        >
          Theme: {theme === 'light' ? 'Light' : 'Dark'}
        </div>
      </header>

      <main className="layout">
        {/* LEFT COLUMN: metrics */}
        <section className="column">
          <div className="card">
            <div className="card-title">Cash on hand</div>
            <div className="card-value">{cashFormatted}</div>
            <div className="card-caption">
              Available at the start/end of this quarter.
            </div>
          </div>

          <div className="card">
            <div className="card-title">Revenue (this quarter)</div>
            <div className="card-value">{revenueFormatted}</div>
            <div className="card-caption">
              Driven by product quality and sales headcount.
            </div>
          </div>

          <div className="card">
            <div className="card-title">Net income (this quarter)</div>
            <div
              className={
                'card-value ' +
                (netIncome >= 0 ? 'card-positive' : 'card-negative')
              }
            >
              {netIncome >= 0 ? '+' : ''}
              {netIncomeFormatted}
            </div>
            <div className="card-caption">
              Revenue minus payroll and other costs.
            </div>
          </div>

          <div className="card">
            <div className="card-title">Team</div>
            <div className="card-caption">
              Engineers: {engineers} · Sales: {sales} · Total:{' '}
              {engineers + sales}
            </div>
            <div className="card-caption">
              Engineers improve product quality; sales grow revenue.
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: decisions */}
        <section className="column">
          <div className="card">
            <div className="card-title">Decisions this quarter</div>

            <div className="field">
              <label>Unit price</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
              <small>
                Higher prices increase revenue per unit but may reduce demand.
              </small>
            </div>

            <div className="field">
              <label>New engineers this quarter</label>
              <input
                type="number"
                value={newEngineers}
                onChange={(e) => setNewEngineers(e.target.value)}
              />
              <small>Engineers improve product quality.</small>
            </div>

            <div className="field">
              <label>New salespeople this quarter</label>
              <input
                type="number"
                value={newSales}
                onChange={(e) => setNewSales(e.target.value)}
              />
              <small>Sales staff increase selling capacity.</small>
            </div>

            <div className="field">
              <label>Salary level vs industry (%)</label>
              <input
                type="number"
                value={salaryPercent}
                onChange={(e) => setSalaryPercent(e.target.value)}
              />
              <small>
                Higher salaries cost more but help attract and retain talent.
              </small>
            </div>

            <button className="button-primary" onClick={runQuarter}>
              Run quarter
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
