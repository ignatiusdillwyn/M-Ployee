const express = require('express')
const {Router} = express

const router = Router()

router.get('/', (req, res) => {
    res.json ({
        message: "Home Page"
    })
})

const employeeRouters = require('./employee')
const employerRouters = require('./employer')
const jobRouters = require('./job')

router.use("/employees", employeeRouters)
router.use("/employers", employerRouters)
router.use("/jobs", jobRouters)

module.exports = router
