import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios";
import { CoinProps } from "../home";
import styles from './details.module.css'


export function Details(){
  const { crypto } = useParams();
  const [coin, setCoin] = useState<CoinProps>()
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  
  useEffect(() => {
    const price = Intl.NumberFormat('en-US', {
      style: "currency",
      currency: "USD",
    })

    const priceCompact = Intl.NumberFormat('en-US', {
      style: "currency",
      currency: "USD",
      notation: "compact"
    })

    async function getCoin() {
      try {
        const response = await axios.get(`https://api.coincap.io/v2/assets/${crypto}`);
        if ('data' in response) {
          const data = response.data;
          
          const formattedCoin: CoinProps = {
            ...data.data,
            formattedPrice: price.format(Number(data.data.priceUsd)),
            formattedMarketPrice: priceCompact.format(Number(data.data.marketCapUsd)),
            formattedVolumePrice: priceCompact.format(Number(data.data.volumeUsd24Hr))
          };

          
          setCoin(formattedCoin);
          setLoading(false)
          return;
        }
        
        
      } catch (error) {
        navigate('/')
      }
    }
    
    getCoin()
    

  }, [crypto])

  if (loading || !coin){
    return (
      <div className={styles.container}>
        <h4 className={styles.center}>Carregando {crypto}... </h4>
      </div>    )
  }

  return (
      <div className={styles.container}>
        <h1 className={styles.center}>{coin?.name}</h1>
        <h1 className={styles.center}>{coin?.symbol}</h1>

        <section className={styles.content}>
          <img className={styles.logo} src={`https://assets.coincap.io/assets/icons/${coin?.symbol.toLowerCase()}@2x.png`} alt="Logo Coin" />
          <h1>{coin?.name} | {coin?.symbol}</h1>
          <p><strong>Preço: </strong> {coin?.formattedPrice}</p>
          <p><strong>Preço: </strong> {coin?.formattedMarketPrice}</p>
          <p><strong>Volume: </strong> {coin?.formattedVolumePrice}</p>
          <p><strong>Mudança 24h: </strong><span className={Number(coin?.changePercent24Hr) > 0 ? styles.profit : styles.loss}>{Number(coin?.changePercent24Hr).toFixed(3)}</span></p>
        </section>
      </div>
  )
}