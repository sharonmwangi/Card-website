const express = require('express')
const router = express.Router()
const protect = require('../middleware/protect')
const {
  login,
  getSecretQuestion,
  verifySecretAnswer,
  resetPassword,
  changePassword
} = require('../controllers/authController')

router.post('/login', login)
router.post('/forgot-password/question', getSecretQuestion)
router.post('/forgot-password/verify', verifySecretAnswer)
router.post('/forgot-password/reset', resetPassword)
router.put('/change-password', protect, changePassword)

module.exports = router