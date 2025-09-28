import { useLocation } from 'react-router-dom'
import { useState } from 'react'

export default function ProductDetail() {
  const location = useLocation()
  const p = location.state || {}
  const [rating, setRating] = useState(0)
  const [review, setReview] = useState('')
  const [reviews, setReviews] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!rating || !review.trim()) return
    const newReview = { id: Date.now(), rating, review }
    setReviews([...reviews, newReview])
    setRating(0)
    setReview('')
  }

  if (!p || !p.id) {
    return <div>Produk tidak ditemukan. Silakan kembali ke Dashboard.</div>
  }

  return (
    <div className="p-6 space-y-6">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 border rounded-lg p-4 bg-white">
          <img src={p.img} alt={p.name} className="w-full h-64 object-cover rounded" />
          <h1 className="text-2xl font-bold mt-4">{p.name}</h1>
          <p className="mt-2 text-gray-700">Rp {p.price.toLocaleString()}</p>
          <p className="mt-2 text-sm text-gray-500">Stok: {p.stock}</p>
          <p className="mt-4">{p.description || 'Deskripsi singkat produk.'}</p>
        </div>

        <aside className="border rounded-lg p-4 bg-white">
          <h2 className="text-xl font-semibold mb-3">Reviews</h2>
          <form onSubmit={handleSubmit} className="mb-4">
            <label className="block mb-2">Rating</label>
            <div className="flex gap-2 mb-3">
              {[1,2,3,4,5].map(s => (
                <button key={s} type="button" onClick={() => setRating(s)} className={`text-2xl ${s <= rating ? 'text-yellow-500' : 'text-gray-300'}`}>★</button>
              ))}
            </div>
            <textarea value={review} onChange={(e)=>setReview(e.target.value)} className="w-full border rounded p-2 mb-3" rows="3" placeholder="Tulis pengalaman Anda..." />
            <button className="px-4 py-2 bg-blue-500 text-white rounded">Submit</button>
          </form>

          <div>
            {reviews.length === 0 ? <p className="text-gray-500">Belum ada review.</p> : (
              <ul className="space-y-3">
                {reviews.map(r => (
                  <li key={r.id} className="border p-3 rounded bg-gray-50">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(r.rating)].map((_,i)=>(<span key={i}>★</span>))}
                    </div>
                    <p>{r.review}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}
