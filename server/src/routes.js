import { Router } from 'express';
import { isValidId, validateApplication } from './validation.js';

const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);

export function applicationRoutes(repository) {
  const router = Router();

  router.param('id', (req, res, next, id) => {
    if (!isValidId(id)) return res.status(400).json({ message: 'Invalid application ID.' });
    next();
  });

  const validate = (req, res, next) => {
    const { errors, data } = validateApplication(req.body);
    if (Object.keys(errors).length) {
      return res.status(400).json({ message: 'Check the form fields.', errors });
    }
    req.applicationData = data;
    next();
  };

  router.get('/', asyncHandler(async (_req, res) => {
    res.json(await repository.list());
  }));

  router.post('/', validate, asyncHandler(async (req, res) => {
    const application = await repository.create(req.applicationData);
    res.status(201).json(application);
  }));

  router.put('/:id', validate, asyncHandler(async (req, res) => {
    const application = await repository.update(req.params.id, req.applicationData);
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.json(application);
  }));

  router.delete('/:id', asyncHandler(async (req, res) => {
    const application = await repository.remove(req.params.id);
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.json({ message: 'Application deleted.' });
  }));

  return router;
}
