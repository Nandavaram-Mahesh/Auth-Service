import express from 'express';
import dotenv from 'dotenv'

import {router as authRoute} from './routes/index.js'

dotenv.config()

const app = express()

// middlewares
app.use(express.json())
app.use(express.urlencoded())

app.use('/api',authRoute)

app.listen(3000,()=>console.log('Server is running on http://localhost:3000'))
