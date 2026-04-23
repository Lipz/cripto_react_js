const CoinCard = ({coin}) => {
    return (
        <div className='coin-card cursor-pointer'>
            <div className="coin-header">
              <img src={coin.image} alt={coin.name} className="coin-image" />
            </div>
            <div className="coin-main">
              <h2>{coin.name}</h2>
              <p className='symbol'> {coin.symbol.toUpperCase()}</p>
            </div>
            <p>Price : ${coin.current_price}</p> 
            <p className={coin.price_change_percentage_24h >= 0  ? 'positive' : 'negative'}>
              {coin.price_change_percentage_24h}%
            </p>
        </div>
    )
}

export default CoinCard