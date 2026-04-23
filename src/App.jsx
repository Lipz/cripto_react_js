import { useState, useEffect } from 'react';
import './App.css'
import CoinCard from './components/CoinCard';
import LimitBar from './components/LimitBar';
import FilterBar from './components/FilterBar';

const URL = import.meta.env.VITE_API_URL_BASE;

function App() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [limit, setLimit] = useState(5);
  const [filter, setFilter] = useState('');

  useEffect( ()=> {
    const fetchData = async () => {
      try {
        const res = await fetch(URL+`&ids=bitcoin&names=Bitcoin&symbols=btc&category=layer-1&price_change_percentage=1h&per_page=${limit}`);
        const data = await res.json();
        setCoins(data);
        console.log(data);
      } catch (err) {
        setError(err);
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [limit] );

  const filteredCoins = coins.filter(coin =>
    coin.name.toLowerCase().includes(filter.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(filter.toLowerCase())
  );
  return (
    <div className="">
      <h1 className="text-3xl font-bold text-blue-600">
        Crypto Dash 🚀
      </h1>

      <LimitBar limit={limit} onChangeLimit={setLimit} />
      <FilterBar filter={filter} onChangeFilter={setFilter} />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCoins.map((coin) => (
            <CoinCard coin={coin} key={coin.id} />
            )
          )}
        </div>
      )}

    </div>
  )
}

export default App
