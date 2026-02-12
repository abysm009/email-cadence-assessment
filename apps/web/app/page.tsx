'use client'

import { useEffect, useState } from 'react'

const DEFAULT_CADENCE = `{
  "id": "cad_123",
  "name": "Welcome Flow",
  "steps": [
    {
      "id": "1",
      "type": "SEND_EMAIL",
      "subject": "Welcome",
      "body": "Hello there"
    },
    {
      "id": "2",
      "type": "WAIT",
      "seconds": 10
    },
    {
      "id": "3",
      "type": "SEND_EMAIL",
      "subject": "Follow up",
      "body": "Checking in"
    }
  ]
}`

export default function Home() {
  const [cadences, setCadences] = useState<any[]>([])
  const [selectedCadence, setSelectedCadence] = useState<any>(null)
  const [json, setJson] = useState(DEFAULT_CADENCE)
  const [cadenceNotif, setCadenceNotif] = useState('')
  const [enrollmentId, setEnrollmentId] = useState('')
  const [enrollmentNotif, setEnrollmentNotif] = useState('')
  const [contactEmail, setContactEmail] = useState('test@test.com')
  const [state, setState] = useState<any>()

  // Fetch cadences list
  const fetchCadences = async () => {
    try {
      const res = await fetch('http://localhost:3001/cadences')
      const data = await res.json()
      setCadences(data)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchCadences()
  }, [])

  // Create new cadence
  const createCadence = async () => {
    try {
      const payload = JSON.parse(json)
      // check if cadence id already exists
      if (cadences.some(c => c.id === payload.id)) {
        setCadenceNotif(`Cadence with id "${payload.id}" already exists. Select it from the list to update.`)
        return
      }
      const res = await fetch('http://localhost:3001/cadences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      const data = await res.json()
      setCadenceNotif('✓ Cadence created successfully!')
      fetchCadences()
      setSelectedCadence(data)
    } catch (err) {
      console.error(err)
      setCadenceNotif('✗ Error creating cadence')
    }
  }

  // Update existing cadence
  const updateCadence = async () => {
    try {
      const payload = JSON.parse(json)
      const res = await fetch(`http://localhost:3001/cadences/${payload.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      await res.json()
      setCadenceNotif('✓ Cadence updated successfully!')
      fetchCadences()
    } catch (err) {
      console.error(err)
      setCadenceNotif('✗ Error updating cadence')
    }
  }

  // Enrollment
  const enroll = async () => {
    try {
      const payload = { cadenceId: selectedCadence?.id || 'cad_123', contactEmail }
      const res = await fetch('http://localhost:3001/enrollments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      const data = await res.json()
      setEnrollmentId(data.id)
      setEnrollmentNotif(`✓ Enrolled successfully! (ID: ${data.id})`)
    } catch (err) {
      console.error(err)
      setEnrollmentNotif('✗ Enrollment failed')
    }
  }

  // Poll
  const poll = async () => {
    try {
      const res = await fetch(`http://localhost:3001/enrollments/${enrollmentId}`)
      setState(await res.json())
    } catch (err) {
      console.error(err)
    }
  }

  // Reset textarea for adding new cadence
  const handleAddCadence = () => {
    setSelectedCadence(null)
    setJson(DEFAULT_CADENCE)
    setCadenceNotif('')
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Cadence Management</h1>

      {/* Main Grid Layout */}
      <div style={styles.mainGrid}>
        
        {/* Left Column - Cadence Editor */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h2 style={styles.cardTitle}>Cadence Editor</h2>
          </div>
          
          {/* Cadence Selector Dropdown */}
          {cadences.length > 0 && (
            <div style={styles.section}>
              <label style={styles.label}>Select Existing Cadence:</label>
              <select
                style={styles.select}
                value={selectedCadence?.id || ''}
                onChange={(e) => {
                  const cadence = cadences.find(c => c.id === e.target.value)
                  if (cadence) {
                    setSelectedCadence(cadence)
                    setJson(JSON.stringify(cadence, null, 2))
                    setCadenceNotif('')
                  }
                }}
              >
                <option value="">-- New Cadence --</option>
                {cadences.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.id} - {c.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Add New Cadence Button */}
          <div style={styles.section}>
            <button
              style={styles.secondaryButton}
              onClick={handleAddCadence}
            >
              + Create New Cadence
            </button>
          </div>

          {/* Cadence JSON Editor */}
          <div style={styles.section}>
            <label style={styles.label}>Cadence JSON:</label>
            <textarea
              style={styles.textarea}
              value={json}
              onChange={e => setJson(e.target.value)}
              placeholder="Enter cadence JSON..."
            />
          </div>

          {/* Create/Update Button */}
          <div style={styles.section}>
            {selectedCadence ? (
              <button style={styles.primaryButton} onClick={updateCadence}>
                Update Cadence
              </button>
            ) : (
              <button style={styles.primaryButton} onClick={createCadence}>
                Create Cadence
              </button>
            )}
          </div>

          {/* Cadence notification */}
          {cadenceNotif && (
            <div style={{
              ...styles.notification,
              backgroundColor: cadenceNotif.includes('✗') ? '#fee' : '#efe',
              borderColor: cadenceNotif.includes('✗') ? '#c33' : '#3c3',
              color: cadenceNotif.includes('✗') ? '#c33' : '#3c3'
            }}>
              {cadenceNotif}
            </div>
          )}
        </div>

        {/* Right Column - Enrollment */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h2 style={styles.cardTitle}>Enrollment</h2>
          </div>

          {/* Selected Cadence Info */}
          <div style={styles.section}>
            <label style={styles.label}>Enrolling to Cadence:</label>
            <div style={styles.infoBox}>
              {selectedCadence ? (
                <>
                  <strong>{selectedCadence.id}</strong>
                  <br />
                  <span style={{ color: '#666' }}>{selectedCadence.name}</span>
                </>
              ) : (
                <span style={{ color: '#999' }}>No cadence selected</span>
              )}
            </div>
          </div>

          {/* Email Input */}
          <div style={styles.section}>
            <label style={styles.label}>Contact Email:</label>
            <input
              type="email"
              style={styles.input}
              value={contactEmail}
              onChange={e => setContactEmail(e.target.value)}
              placeholder="Enter email..."
            />
          </div>

          {/* Enroll Button */}
          <div style={styles.section}>
            <button
              style={styles.primaryButton}
              onClick={enroll}
              disabled={!selectedCadence}
            >
              Enroll Contact
            </button>
          </div>

          {/* Enrollment notification */}
          {enrollmentNotif && (
            <div style={{
              ...styles.notification,
              backgroundColor: enrollmentNotif.includes('✗') ? '#fee' : '#e3f2fd',
              borderColor: enrollmentNotif.includes('✗') ? '#c33' : '#2196f3',
              color: enrollmentNotif.includes('✗') ? '#c33' : '#1976d2'
            }}>
              {enrollmentNotif}
            </div>
          )}

          {/* Poll State Button */}
          {enrollmentId && (
            <div style={styles.section}>
              <button
                style={styles.secondaryButton}
                onClick={poll}
              >
                🔄 Poll Enrollment State
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Poll State Display - Full Width */}
      {state && (
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h2 style={styles.cardTitle}>Enrollment State</h2>
          </div>
          <pre style={styles.codeBlock}>
            {JSON.stringify(state, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: 40,
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    backgroundColor: '#f5f7fa',
    minHeight: '100vh'
  },
  title: {
    fontSize: 32,
    fontWeight: 700,
    marginBottom: 30,
    color: '#1a202c'
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 20,
    marginBottom: 20
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    padding: 24,
    border: '1px solid #e2e8f0'
  },
  cardHeader: {
    borderBottom: '2px solid #e2e8f0',
    paddingBottom: 12,
    marginBottom: 20
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 600,
    margin: 0,
    color: '#2d3748'
  },
  section: {
    marginBottom: 20
  },
  label: {
    display: 'block',
    fontSize: 14,
    fontWeight: 600,
    marginBottom: 8,
    color: '#4a5568'
  },
  select: {
    width: '100%',
    padding: '10px 12px',
    fontSize: 14,
    borderRadius: 6,
    border: '1px solid #cbd5e0',
    backgroundColor: '#fff',
    cursor: 'pointer',
    outline: 'none',
    transition: 'border-color 0.2s'
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    fontSize: 14,
    borderRadius: 6,
    border: '1px solid #cbd5e0',
    outline: 'none',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box'
  },
  textarea: {
    width: '100%',
    height: 200,
    padding: 12,
    fontSize: 13,
    fontFamily: 'Monaco, Consolas, "Courier New", monospace',
    borderRadius: 6,
    border: '1px solid #cbd5e0',
    outline: 'none',
    resize: 'vertical',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box'
  },
  primaryButton: {
    backgroundColor: '#4299e1',
    color: '#fff',
    padding: '10px 20px',
    fontSize: 14,
    fontWeight: 600,
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    transition: 'background-color 0.2s',
    width: '100%'
  },
  secondaryButton: {
    backgroundColor: '#fff',
    color: '#4299e1',
    padding: '10px 20px',
    fontSize: 14,
    fontWeight: 600,
    border: '2px solid #4299e1',
    borderRadius: 6,
    cursor: 'pointer',
    transition: 'all 0.2s',
    width: '100%'
  },
  notification: {
    padding: 12,
    borderRadius: 6,
    border: '1px solid',
    fontSize: 14,
    fontWeight: 500
  },
  infoBox: {
    padding: 12,
    backgroundColor: '#f7fafc',
    border: '1px solid #e2e8f0',
    borderRadius: 6,
    fontSize: 14
  },
  codeBlock: {
    backgroundColor: '#1a202c',
    color: '#68d391',
    padding: 16,
    borderRadius: 6,
    fontSize: 13,
    fontFamily: 'Monaco, Consolas, "Courier New", monospace',
    overflow: 'auto',
    maxHeight: 400
  }
}