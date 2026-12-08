import express from 'express';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { validate, TYPES } from './validate.js';

const { MONGODB_URI, PORT = 5000 } = process.env;
if (!MONGODB_URI) throw new Error('Set MONGODB_URI');
await mongoose.connect(MONGODB_URI);
const Enquiry = mongoose.model('Enquiry', new mongoose.Schema({ name: String, method: String, contact: String, propertyType: { type: String, enum: TYPES } }, { timestamps: true }));

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '10kb' }));
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, message: { message: 'Too many requests. Try again in 15 minutes.' } });

app.post('/api/enquiries', limiter, async (req, res) => {
  if (req.body?.website) return res.status(400).json({ message: 'Request rejected.' }); // honeypot
  const { data, errors, ok } = validate(req.body);
  if (!ok) return res.status(422).json({ message: 'Check the highlighted fields.', errors });
  try {
    const saved = await Enquiry.create(data);
    res.status(201).json({ reference: saved.id.slice(-6).toUpperCase() });
  } catch (err) {
    console.error('Save failed:', err.name);
    res.status(500).json({ message: 'Your request was not saved. Please try again.' });
  }
});
app.use('/api', (req, res) => res.status(404).json({ message: 'Not found' }));


const dist = fileURLToPath(new URL('../client/dist', import.meta.url));
if (existsSync(dist)) {
  const pages = JSON.parse(readFileSync(new URL('../client/src/seo.json', import.meta.url)));
  const html = readFileSync(`${dist}/index.html`, 'utf8');
  app.use(express.static(dist, { index: false }));
  app.get('*', (req, res) => {
    const page = pages[req.path];
    res.status(page ? 200 : 404).send(html
      .replace(/<title>.*<\/title>/, `<title>${page?.title ?? 'Page not found'}</title>`)
      .replace('__DESCRIPTION__', page?.description ?? 'Page not found'));
  });
}
app.use((err, req, res, next) => res.status(err.status || 500).json({ message: 'The request could not be read.' }));
app.listen(PORT, () => console.log(`Listening on ${PORT}`));
