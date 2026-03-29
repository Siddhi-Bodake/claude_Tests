const { Router } = require('express');
const { randomUUID } = require('crypto');

const router = Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/api/contacts', (req, res) => {
  const { name, email, phone } = req.body;
  const errors = [];

  if (!name || typeof name !== 'string' || name.trim() === '') {
    errors.push({ field: 'name', message: 'name is required' });
  }

  if (!email || typeof email !== 'string' || email.trim() === '') {
    errors.push({ field: 'email', message: 'email is required' });
  } else if (!EMAIL_RE.test(email.trim())) {
    errors.push({ field: 'email', message: 'email must be a valid email address' });
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const contact = {
    id: randomUUID(),
    name: name.trim(),
    email: email.trim(),
    ...(phone !== undefined && { phone }),
  };

  res.status(201).json(contact);
});

module.exports = router;
