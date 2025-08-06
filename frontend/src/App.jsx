import { useState } from 'react';

function App() {
  const [features, setFeatures] = useState({
    duration: '',
    protocol_type: '',
    service: '',
    src_bytes: '',
    dst_bytes: '',
    // Add more features based on your model
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFeatures({
      ...features,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://127.0.0.1:8000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(features),
      });

      const data = await response.json();
      setResult(data.prediction);
    } catch (error) {
      console.error('Prediction error:', error);
      setResult('Prediction failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>AI Threat Detection</h1>
      <form onSubmit={handleSubmit}>
        <input name="duration" placeholder="Duration" onChange={handleChange} /><br />
        <input name="protocol_type" placeholder="Protocol Type" onChange={handleChange} /><br />
        <input name="service" placeholder="Service" onChange={handleChange} /><br />
        <input name="src_bytes" placeholder="Src Bytes" onChange={handleChange} /><br />
        <input name="dst_bytes" placeholder="Dst Bytes" onChange={handleChange} /><br />
        {/* Add more fields as needed */}

        <button type="submit" disabled={loading}>
          {loading ? 'Predicting...' : 'Predict'}
        </button>
      </form>

      {result && (
        <div style={{ marginTop: '1rem' }}>
          <strong>Prediction:</strong> {result}
        </div>
      )}
    </div>
  );
}

export default App;
