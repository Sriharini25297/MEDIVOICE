const express = require('express');
const { createDoctor,createPharmacist,listDoctors,listPharmacists } = require('../controllers/adminController.js');
const router = express.Router();

router.post('/doctors',createDoctor);
router.get('/doctors',listDoctors);
router.post('/pharmacist',createPharmacist);
router.get('/pharmacist',listPharmacists);

module.exports = router;