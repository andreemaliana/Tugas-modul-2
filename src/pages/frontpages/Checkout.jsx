import { useState } from "react";

export default function Checkout() {
  const [form, setForm] = useState({
    nama: "",
    email: "",
    alamat: "",
    hp: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.nama.trim()) newErrors.nama = "Nama lengkap wajib diisi";
    if (!form.email.match(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/))
      newErrors.email = "Format email tidak valid";
    if (!form.alamat.trim()) newErrors.alamat = "Alamat wajib diisi";
    if (!form.hp.match(/^\d{10,15}$/))
      newErrors.hp = "Nomor HP harus angka (10–15 digit)";
    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length === 0) {
      alert("Checkout berhasil!");
      setForm({ nama: "", email: "", alamat: "", hp: "" });
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <div className="border rounded p-6 bg-white shadow max-w-lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium">Nama Lengkap</label>
            <input
              type="text"
              name="nama"
              value={form.nama}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            />
            {errors.nama && (
              <p className="text-red-500 text-sm">{errors.nama}</p>
            )}
          </div>

          <div>
            <label className="block font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block font-medium">Alamat</label>
            <textarea
              name="alamat"
              value={form.alamat}
              onChange={handleChange}
              rows="3"
              className="w-full border rounded px-3 py-2"
            />
            {errors.alamat && (
              <p className="text-red-500 text-sm">{errors.alamat}</p>
            )}
          </div>

          <div>
            <label className="block font-medium">Nomor HP</label>
            <input
              type="text"
              name="hp"
              value={form.hp}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            />
            {errors.hp && <p className="text-red-500 text-sm">{errors.hp}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Submit Checkout
          </button>
        </form>
      </div>
    </div>
  );
}
