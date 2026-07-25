import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section>
      <h1>Home</h1>
      <p>This is a minimal client-side routing demo built with React Router DOM.</p>
      <p>
        Try the nav links above, or jump straight to the <Link to="/contact">contact page</Link>.
      </p>
    </section>
  )
}
