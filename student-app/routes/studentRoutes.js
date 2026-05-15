const express = require('express');

const router = express.Router();

const studentController = require('../controllers/studentController');

// GET students
router.get('/', studentController.getStudents);

// POST student
router.post('/', studentController.addStudent);

module.exports = router;