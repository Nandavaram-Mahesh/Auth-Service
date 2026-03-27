import express from 'express';
import { signupHandler } from '../../controllers/signup.controller.js';
import { login } from '../../controllers/login.controller.js';

const router = express.Router()

// signup
router.post('/signup',signupHandler)
// login
router.post('/login',login)


export {router};