const express = require('express')
// const sequelize = require('./config/database')
const app = express()
const port = 3000
const { Sequelize } = require('sequelize');
const routes = require('./routes')

// Option 1: Passing a connection URI
// const sequelize = new Sequelize('postgres://postgres:Ultraman2!@localhost:5432/M-ployee')


app.use(routes)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
