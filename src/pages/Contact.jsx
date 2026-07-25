import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section>
      <h1>Contact</h1>
      {submitted ? (
        <p>Thanks — this demo form doesn't send anywhere, but it worked!</p>
      ) : (
        <form onSubmit={handleSubmit} className="contact-form">
          <label>
            Name
            <input type="text" required />
          </label>
          <label>
            Email
            <input type="email" required />
          </label>
          <label>
            Message
            <textarea rows="4" required />
          </label>
          <button type="submit">Send</button>
        </form>
      )}
    </section>
  )
}
