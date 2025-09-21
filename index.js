
import express from 'express'
import mongoose from 'mongoose'
import bodyParser from 'body-parser'
import dotenv from 'dotenv'
import authRouter from './src/routes/auth-router.routes.js'
import { databaseConnection } from './src/config/database.js'
const app = express()
databaseConnection();
app.use(express.json())

app.use(express.json())
app.use(bodyParser.urlencoded({extended: true}));
app.use('/api/auth',authRouter)

app.listen(3000,() => {
    console.log('Serve is running on http://localhost:3000')
})