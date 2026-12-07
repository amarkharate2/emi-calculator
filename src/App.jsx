import { useState } from 'react'
import './App.css'

function App() {
  const [principal, setPrincipal] = useState('')
  const [rate, setRate] = useState('')
  const [tenure, setTenure] = useState('')
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)

  const validateInputs = () => {
    const newErrors = {}

    if (!principal || principal <= 0) {
      newErrors.principal = 'Please enter a valid loan amount'
    }
    if (!rate || rate < 0) {
      newErrors.rate = 'Please enter a valid interest rate'
    }
    if (!tenure || tenure <= 0) {
      newErrors.tenure = 'Please enter a valid tenure in years'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const calculateEMI = (e) => {
    e.preventDefault()

    if (!validateInputs()) {
      setResult(null)
      return
    }

    const P = parseFloat(principal)
    const R = parseFloat(rate) / 12 / 100
    const N = parseFloat(tenure) * 12

    if (R === 0) {
      const emi = P / N
      const totalInterest = 0
      setResult({ emi: emi.toFixed(2), totalInterest: totalInterest.toFixed(2) })
      return
    }

    const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1)
    const totalPayment = emi * N
    const totalInterest = totalPayment - P

    setResult({
      emi: emi.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
    })
  }

  const handleReset = () => {
    setPrincipal('')
    setRate('')
    setTenure('')
    setErrors({})
    setResult(null)
  }

  return (
    <div className="app-container">
      <div className="calculator-card">
        <h1>EMI Calculator</h1>
        <p className="subtitle">Calculate your monthly loan payment easily</p>

        <form onSubmit={calculateEMI}>
          <div className="form-group">
            <label htmlFor="principal">Loan Amount (₹)</label>
            <input
              id="principal"
              type="number"
              value={principal}
              onChange={(e) => {
                setPrincipal(e.target.value)
                if (errors.principal) {
                  setErrors({ ...errors, principal: '' })
                }
              }}
              placeholder="Enter loan amount"
              min="0"
              step="1000"
            />
            {errors.principal && <span className="error">{errors.principal}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="rate">Annual Interest Rate (%)</label>
            <input
              id="rate"
              type="number"
              value={rate}
              onChange={(e) => {
                setRate(e.target.value)
                if (errors.rate) {
                  setErrors({ ...errors, rate: '' })
                }
              }}
              placeholder="Enter interest rate"
              min="0"
              step="0.01"
            />
            {errors.rate && <span className="error">{errors.rate}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="tenure">Tenure (Years)</label>
            <input
              id="tenure"
              type="number"
              value={tenure}
              onChange={(e) => {
                setTenure(e.target.value)
                if (errors.tenure) {
                  setErrors({ ...errors, tenure: '' })
                }
              }}
              placeholder="Enter tenure"
              min="0"
              step="1"
            />
            {errors.tenure && <span className="error">{errors.tenure}</span>}
          </div>

          <div className="button-group">
            <button type="submit" className="btn btn-primary">
              Calculate EMI
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleReset}>
              Reset
            </button>
          </div>
        </form>

        {result && (
          <div className="results">
            <h2>Results</h2>
            <div className="result-grid">
              <div className="result-item">
                <span className="result-label">Monthly EMI</span>
                <span className="result-value">₹{result.emi}</span>
              </div>
              <div className="result-item">
                <span className="result-label">Total Interest</span>
                <span className="result-value">₹{result.totalInterest}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
