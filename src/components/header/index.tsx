import styles from './header.module.css'
import logoImg from '../../assets/logo-site.svg'
import { Link } from 'react-router-dom'


export function Header() {
  return(
    <header className={styles.container}>
      <Link to='/'>
        <img className={styles.logo}src={logoImg} alt="Logo Cripto App" />
      </Link>
    </header>

  )
}