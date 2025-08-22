import { Link, useNavigate } from 'react-router-dom'
import styles from './home.module.css'
import { BsSearch } from 'react-icons/bs'
import { FormEvent, useEffect, useState } from 'react'
import axios from 'axios';

export interface CoinProps{
  id: string;
  symbol: string;
  name: string;
  marketCapUsd: string;
  formattedMarketPrice: string;
  volumeUsd24Hr: string;
  formattedVolumePrice: string;
  priceUsd: string;
  changePercent24Hr: string;
  formattedPrice: string;
  vwap24Hr: string;
  explorer: string;
}

export function Home(){
  const [input, setInput] = useState("")
  const [coins, setCoins] = useState<CoinProps[]>([])
  const [offset, setOffset] = useState(0)

  const navigate = useNavigate()
  useEffect(() => {
    getData();
  }, [offset])


  async function getData(){
    try {
      const response = await axios.get(`https://api.coincap.io/v2/assets?limit=10&offset=${offset}`);
      
      const data: CoinProps[] = response.data.data;

      const price = Intl.NumberFormat('en-US', {
        style: "currency",
        currency: "USD",
      })

      const priceCompact = Intl.NumberFormat('en-US', {
        style: "currency",
        currency: "USD",
        notation: "compact"
      })

      const formattedResult = data.map((item) => {
        const formatted = {
          ...item,
          formattedPrice: price.format(Number(item.priceUsd)),
          formattedMarketPrice: priceCompact.format(Number(item.marketCapUsd)),
          formattedVolumePrice: priceCompact.format(Number(item.volumeUsd24Hr))
        }

        return formatted
      })

      const listCoins = [...coins, ...formattedResult]
      setCoins(listCoins)

    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }

  function handleSubmit(e: FormEvent){
    e.preventDefault();
    if (input === "") return; 

    navigate(`/details/${input}`)

  }

  const handleGetMore= () => {
    if (offset === 0){
      setOffset(10)
      return;
    }
    setOffset(offset + 10)
  }

  return (
    <main className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input 
        type="text"
        placeholder='Digite o nome da moeda... Ex: bitcoin' 
        value={input}
        onChange={e => setInput(e.target.value)}
        />
        <button type='submit'>
          <BsSearch size={30} color='#fff'/>
        </button>
      </form>

      <table>         
        <thead>
          <tr>
            <th scope='col'>Moeda</th>
            <th scope='col'>Valor de Mercado</th>
            <th scope='col'>Preço</th>
            <th scope='col'>Volume</th>
            <th scope='col'>Mudança 24h</th>
          </tr>
        </thead>

        <tbody id='tbody'>

          {coins.length > 0 && coins.map((coin) => (
          <tr className={styles.tr}>
            
            <td className={styles.tdLabel} data-label='Moeda'>
              <Link to={`/details/${coin.id}`}>
              <div className={styles.name}>
                <img className={styles.logo} src={`https://assets.coincap.io/assets/icons/${coin.symbol.toLowerCase()}@2x.png`} alt="Logo Coin" />
                  <span>{coin.name}</span>
              </div>
              </Link>
            </td>

            <td className={styles.tdLabel} data-label='Valor de Mercado'>
              {coin.formattedMarketPrice}
            </td>

            <td className={styles.tdLabel} data-label='Preço'>
              {coin.formattedPrice}
            </td>


            <td className={styles.tdLabel} data-label='Volume'>
              {coin.formattedVolumePrice}
            </td>

            <td className={Number(coin.changePercent24Hr) > 0 ? styles.tdProfit: styles.tdLoss} data-label='Mudança 24h'>
              <span>{Number(coin.changePercent24Hr).toFixed(3)}</span>
            </td>

          </tr>
          ))}
        </tbody>
      </table>

      <button className={styles.buttonMore} onClick={handleGetMore}>
        Carregar mais...
      </button>
    </main>
  )
}