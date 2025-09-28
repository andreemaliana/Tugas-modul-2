import { useCart } from '../../utils/CartContext'
import { Link } from 'react-router-dom'

export default function Cart() {
  const { cart, updateQty, removeFromCart } = useCart()
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)

  if (cart.length === 0) {
    return <div>
      <h1 className="text-2xl font-bold mb-4">Keranjang Belanja</h1>
      <p className="text-gray-600">Keranjang kosong. <Link to="/" className="text-blue-600 underline">Lihat produk</Link></p>
    </div>
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Keranjang Belanja</h1>
      <div className="space-y-4">
        {cart.map(item => (
          <div key={item.id} className="flex items-center gap-4 border rounded p-4 bg-white">
            <img src={item.img} alt={item.name} className="w-24 h-24 object-cover rounded" />
            <div className="flex-1">
              <h2 className="font-semibold">{item.name}</h2>
              <p className="text-gray-600">Rp {item.price.toLocaleString()}</p>
              <div className="flex items-center gap-2 mt-2">
                <button onClick={() => updateQty(item.id, item.qty - 1)} className="px-2 border rounded">-</button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)} className="px-2 border rounded">+</button>
                <button onClick={() => removeFromCart(item.id)} className="ml-4 text-red-600">Hapus</button>
              </div>
            </div>
          </div>
        ))}

        <div className="text-right">
          <p className="text-lg font-semibold">Subtotal: Rp {subtotal.toLocaleString()}</p>
          <Link to="/checkout" className="inline-block mt-2 px-4 py-2 bg-blue-600 text-white rounded">Lanjutkan ke Checkout</Link>
        </div>
      </div>
    </div>
  )
}
