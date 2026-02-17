import { Link } from 'react-router-dom'
import logo from '../assets/images/logo.png'

export default function Logo() {
  return (
    <Link to="/" className="flex items-center whitespace-nowrap">
      <img 
        src={logo}
        alt="EVOWIZ Digital Solutions"
        className="h-14 w-auto"
      />
    </Link>
  )
}
