const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');

const authController = require('../controllers/authController');
const userController = require('../controllers/userController');
const patientController = require('../controllers/patientController');
const doctorController = require('../controllers/doctorController');
const consultationController = require('../controllers/consultationController');

// public
router.post('/login', authController.login);
router.post('/usuarios', userController.createUser);

// protected
router.use(authMiddleware);

router.get('/usuarios', userController.listUsers);

router.post('/pacientes', patientController.createPatient);
router.get('/pacientes', patientController.listPatients);
router.get('/pacientes/:id', patientController.getPatientById);

router.post('/medicos', doctorController.createDoctor);
router.get('/medicos', doctorController.listDoctors);

router.post('/consultas', consultationController.createConsultation);
router.get('/consultas', consultationController.listConsultations);
router.get('/consultas/:id', consultationController.getConsultationById);

module.exports = router;
