const express = require('express');
const router = express.Router();
const multer = require('multer');
const User = require('../models/User');
const upload = multer({dest : 'uploads/', fileFilter : (req, file, cb) => {
    const ok = /\.(jpe?g|png)$/i.test(file.originalname);
    cb(null, ok);
}
});

router.post('/', upload.single('photo'), async(req, res) => {
    const {
        name, gender, dob, email, phone, state, city, hobbies = []
    } = req.body;
    if(!name || !gender || !dob || !state || !city){
        return res.status(400).json({error : 'Misiing required fields'});
    }
    if(!phone){
        return res.status(400).json({error: 'Phone number required'});
    }
    const user = new User({
        name, gender, dob, email, phone, state, city,
        hobbies: Array.isArray(hobbies) ? hobbies : [hobbies],
        photo: req.file ? req.file.filename : undefined
    });
    await user.save();
    res.json(user);
});
// router.get('/', async ( req, res) => {
//     const filter = {};
//     if(req.query.name){
//         filter.name = new RegExp(req.query.name, 'i');
//     }
//     const page = parseInt(req.query.page) || 1;
//     const per = 5;
//     const total = await User.countDocuments(filter);
//     const users = await User.find(filter)
//     .skip((page - 1) * per)
//     .limit(per)
//     .sort({createdAt: -1});
//     res.json({ usres, total, page, per});
    
// });
router.get('/users', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const per = parseInt(req.query.perPage) || 5;
  const name = req.query.name || '';

  const filter = name ? { name: { $regex: name, $options: 'i' } } : {};
  const total = await User.countDocuments(filter);
  const users = await User.find(filter)
    .skip((page - 1) * per)
    .limit(per);

  res.json({ users, total, page, per });
});

module.exports = router;