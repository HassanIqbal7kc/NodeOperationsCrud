const express = require("express");
const router = express.Router();

const authController = require("../controller/authController");
const verifyToken = require("../middleware");

const { validateSignup, validateLogin, validateForgotPassword, validateVerifyOtp, validateResetPassword } = require("../validations/userValidation");

// Authentication Routes
router.post("/signup", validateSignup, authController.register);
router.post("/login", validateLogin, authController.login);
router.post("/logout", verifyToken, authController.logout);
router.post("/forgot-password", validateForgotPassword, authController.requestOtp);
router.post("/verify-otp", validateVerifyOtp, authController.verifyOtp);
router.post("/reset-password", validateResetPassword, authController.resetPassword);

module.exports = router;
