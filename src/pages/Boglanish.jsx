import React, { useState } from 'react'

const Boglanish = () => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const TOKEN = '8348012392:AAHa5OVBWLtuFGfSsQXpA6u8Xme89m0FHKg'
    const CHAT_ID = '8085252809'

    const text = `
📩 Yangi murojaat!
👤 Ism: ${form.name}
📞 Telefon: ${form.phone}
📧 Email: ${form.email}
💬 Xabar: ${form.message}
    `

    await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text
      })
    })

    alert("Xabaringiz yuborildi ✅")
    setForm({ name: '', phone: '', email: '', message: '' })
  }

  return (
    <div className="contact">
      <h1 className="contact__title">Biz bilan bog‘lanish</h1>

      <form className="contact__form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Ismingiz"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Telefon raqamingiz"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email manzilingiz"
          value={form.email}
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Telegram botga yuboriladigan xabar..."
          value={form.message}
          onChange={handleChange}
          rows="5"
          required
        ></textarea>

        <button type="submit" className="contact__btn">
          🚀 Jo‘natish
        </button>
      </form>
    </div>
  )
}

export default Boglanish
