import express from 'express';
import mongoose from 'mongoose';
import Application, { STATUSES } from './model.js';

const FIELDS = ['company', 'role', 'status', 'followUpDate', 'notes'];

// Accept only known fields, so clients cannot set _id or timestamps.
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => f in body).map((f) => [f, body[f]]));

const httpError = (status, message) => Object.assign(new Error(message), { status });

function checkId(req, res, next, id) {
  next(mongoose.isValidObjectId(id) ? undefined : httpError(400, 'Invalid application id'));
}

const app = express();
app.use(express.json({ limit: '10kb' }));
const router = express.Router();
router.param('id', checkId);

// Express 5 forwards rejected promises to the error handler.
router.get('/', async (req, res) => {
  const { status } = req.query;
  if (status && !STATUSES.includes(status)) throw httpError(400, 'Unknown status');
  res.json(await Application.find(status ? { status } : {}).sort({ createdAt: -1 }));
});

router.post('/', async (req, res) => {
  res.status(201).json(await Application.create(pick(req.body)));
});

router.patch('/:id', async (req, res) => {
  const doc = await Application.findByIdAndUpdate(req.params.id, pick(req.body), {
    new: true,
    runValidators: true,
  });
  if (!doc) throw httpError(404, 'Application not found');
  res.json(doc);
});

router.delete('/:id', async (req, res) => {
  if (!(await Application.findByIdAndDelete(req.params.id))) {
    throw httpError(404, 'Application not found');
  }
  res.status(204).end();
});

app.use('/api/applications', router);
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((err, req, res, next) => {
  const invalid = err.name === 'ValidationError' || err.name === 'CastError';
  const status = invalid ? 400 : err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? 'Server error' : err.message });
});

export default app;
