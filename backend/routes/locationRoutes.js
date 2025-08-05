// const router = require('express').Router();
// const { staticWithCities} = require('../data/stateWithCities.json');
// const staticWithCities = require('../data/stateWithCities.json');

// router.get('/states', (req, res) => res.json({states : Object.keys(staticWithCities)}));
// router.get('/cities/:state', (req, res) => {
//     const cities = staticWithCities[req.params.state];
//     res.json({cities});
// });

// router.get('/states', (req, res) => {
//   res.json({ states: Object.keys(staticWithCities) });
// });

// router.get('/cities/:state', (req, res) => {
//   const cities = staticWithCities[req.params.state];
//   res.json({ cities: cities || [] });
// });

// module.exports = router;

// locationRoutes.js
const router = require('express').Router();
const staticWithCities = require('../data/stateWithCities.json');

router.get('/states', (req, res) => {
  res.json({ states: Object.keys(staticWithCities) });
});

router.get('/cities/:state', (req, res) => {
  const cities = staticWithCities[req.params.state];
  res.json({ cities: cities || [] });
});

module.exports = router;
