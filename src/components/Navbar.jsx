import { Link } from 'react-router-dom'
import { useCart } from '../utils/CartContext'

export default function Navbar() {
  const { totalQty } = useCart()
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl">TokoPadia</Link>
      <div className="flex items-center gap-6">
        <Link to="/" className="hover:text-gray-200">Dashboard</Link>
        <Link to="/cart" className="hover:text-gray-200 flex items-center gap-2">
          Keranjang
          <span className="bg-white text-blue-600 rounded-full px-2 text-sm">{totalQty}</span>
        </Link>
        <Link to="/checkout" className="hover:text-gray-200">Checkout</Link>
      </div>
    </nav>
  )
}
