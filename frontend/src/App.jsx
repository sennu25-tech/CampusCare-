
import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [message, setMessage] = useState('')



async function handleSubmit(e) {
  e.preventDefault()

  if (!name || !category || !description) {
    setMessage('Please fill in all the fields.')
    return
  }

  try {
    const response = await fetch(
      'https://campuscare-backend-cjfj.onrender.com/api/complaints',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name,
          category,
          description
        })
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Submission failed')
    }

    setMessage('Complaint submitted successfully!')

    setName('')
    setCategory('')
    setDescription('')

  } catch (error) {
    setMessage('Error: ' + error.message)
  }
}




  return (
    <div className="app">

      <nav className="navbar">
        <h2>CampusCare</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#problems">Problems</a>
          <a href="#report">Report</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <h1>Make Your Campus Better!</h1>
        <p>Report campus problems and help us create a better campus.</p>
        <a href="#report">
          <button>Report a Problem</button>
        </a>
      </section>

      <section className="problems" id="problems">
        <h2>What problems can you report?</h2>

        <div className="cards">
          <div className="card">
            <h3>💧 Water Issues</h3>
            <p>Report water shortages or leakage.</p>
          </div>

          <div className="card">
            <h3>📶 Wi-Fi Issues</h3>
            <p>Report internet connection problems.</p>
          </div>

          <div className="card">
            <h3>💡 Electricity</h3>
            <p>Report electricity problems.</p>
          </div>

          <div className="card">
            <h3>🧹 Cleanliness</h3>
            <p>Report cleaning problems.</p>
          </div>
        </div>
      </section>

      <section className="report-section" id="report">
        <h2>Submit Your Complaint</h2>
        <p>Tell us what is happening on your campus.</p>

        <form onSubmit={handleSubmit}>

          <label>Student Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Problem Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select a category</option>
            <option>Water Issue</option>
            <option>Wi-Fi Issue</option>
            <option>Electricity</option>
            <option>Cleanliness</option>
            <option>Other</option>
          </select>

          <label>Describe Your Problem</label>
          <textarea
            placeholder="Explain your problem here..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button type="submit">Submit Complaint</button>

          {message && <p className="message">{message}</p>}

        </form>
      </section>

      <footer>
        <p>CampusCare © 2026 | Making Campus Better Together</p>
      </footer>

    </div>
  )
}

export default App

