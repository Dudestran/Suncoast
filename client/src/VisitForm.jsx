import { useState } from 'react';

export default function VisitForm({ options }) {
  const [form, setForm] = useState({ name: '', method: 'phone', contact: '', propertyType: '', website: '' });
  const [result, setResult] = useState({});
  const [busy, setBusy] = useState(false);
  const bind = (key) => ({ id: key, value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }), 'aria-invalid': !!result.errors?.[key] });
  const error = (key) => result.errors?.[key] && <small role="alert">{result.errors[key]}</small>;

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setResult({});
    try {
      const res = await fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      setResult(await res.json());
    } catch {
      setResult({ message: 'We could not reach the server. Check your connection and try again.' });
    }
    setBusy(false);
  }
  return (
    <section id="visit">
      <h2>Request a site visit</h2>
      {result.reference ? <p className="success" role="status">Request saved. Your reference is {result.reference}.</p> : (
        <form onSubmit={submit} noValidate>
          <label htmlFor="name">Name</label><input {...bind('name')} autoComplete="name" />{error('name')}
          <label htmlFor="method">Contact me by</label>
          <select {...bind('method')}><option value="phone">Phone</option><option value="email">Email</option></select>{error('method')}
          <label htmlFor="contact">{form.method === 'phone' ? 'Mobile number' : 'Email address'}</label>
          <input {...bind('contact')} type={form.method === 'phone' ? 'tel' : 'email'} />{error('contact')}
          <label htmlFor="propertyType">Property type</label>
          <select {...bind('propertyType')}><option value="">Choose one</option>{options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>{error('propertyType')}
          <input {...bind('website')} className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {result.message && <p role="alert" className="fail">{result.message}</p>}
          <button disabled={busy}>{busy ? 'Sending…' : 'Request site visit'}</button>
        </form>
      )}
    </section>
  );
}
