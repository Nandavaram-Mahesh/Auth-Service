import express from 'express';
import {router as authRouter} from './v1/auth.route.js'

const router = express.Router()

router.use('/v1',authRouter)

export {router}