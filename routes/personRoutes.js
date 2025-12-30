const express = require('express');
const router = express.Router();
const Person = require('../models/Person');

router.get('/', async (req, res) => {
  const people = await Person.find();
  res.render('list', { people });
});

router.get('/new', (req, res) => {
  res.render('create');
});

router.post('/', async (req, res) => {
  await Person.create(req.body);
  res.redirect('/person');
});

router.get('/:id/edit', async (req, res) => {
  const person = await Person.findById(req.params.id);
  res.render('edit', { person });
});

router.put('/:id', async (req, res) => {
  await Person.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/person');
});

router.delete('/:id', async (req, res) => {
  await Person.findByIdAndDelete(req.params.id);
  res.redirect('/person');
});

module.exports = router;