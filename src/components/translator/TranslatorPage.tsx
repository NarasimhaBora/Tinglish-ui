import { useState, useEffect } from 'react'
import TeluguEditor from './index'
import { translateText } from './translatorService'

export default function TranslatorPage() {

  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const delay = setTimeout(async () => {
      if (input.trim()) {
        setLoading(true)
        setError('')
        try {
          console.log('Translating:', input)
          const result = await translateText(input)
          console.log('Translation result:', result)
          setOutput(result)
        } catch (err) {
          const errorMsg = err instanceof Error ? err.message : 'Translation failed'
          console.error('Translation failed', err)
          setError(errorMsg)
          setOutput('')
        } finally {
          setLoading(false)
        }
      }
    }, 700)

    return () => clearTimeout(delay)
  }, [input])

  return (
    <div style={{ padding: '40px' }}>
      <h2>Tinglish → Telugu AI Translator</h2>

      <TeluguEditor value={input} onChange={setInput} />
      {error && <div style={{ color: 'red', marginTop: '10px' }}>Error: {error}</div>}
      {loading && <div style={{ color: 'blue', marginTop: '10px' }}>Translating...</div>}
      <br />
      <TeluguEditor value={output} onChange={() => {}} readOnly />
    </div>
  )
}
