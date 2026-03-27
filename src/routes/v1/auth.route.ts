import express from 'express';
import { signupHandler } from '../../controllers/signup.controller.js';

const router = express.Router()

// signup
router.post('/signup',signupHandler)
// login
// router.post('/login')


export {router};