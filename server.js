const express = require('express');
const dotenv = require('dotenv').config();
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorMiddleware');
const cors = require('cors')


connectDB()

const app = express()

app.use(cors())

app.use(express.json())


app.use('/api/user', require('./routes/userRoute'));
app.use('/api/categories', require('./routes/categoryRoute'))
app.use('/api/groups', require('./routes/groupRoute'))
app.use('/api/transactions', require('./routes/transactionRoute'))
app.use('/api/auth', require('./routes/authRoute'))
app.use('/api/balance', require('./routes/balanceRoute'))


app.get('/', (req, res) => {
    res.json({message: 'tested OK'})
})

// app.use(errorHandler)

const PORT = process.env.PORT || 8000

app.listen(PORT, () => {
    console.log(`Server is listening to http://localhost:${PORT}`)
})