const registerService = require("../services/auth/registerService");
const loginService = require("../services/auth/loginService");
const logoutService = require("../services/auth/logout.js");
const forgotPasswordService = require("../services/auth/forgotPassword");

exports.register = async (req, res) => {
  try {
    const response = await registerService.registerUser(req.body);
    const statusCode = response?.status || (response?.success === false ? 400 : 200);
    res.status(statusCode).json(response);
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

exports.login = async (req, res) => {
  try {
    const response = await loginService.loginUser(req.body);
    const statusCode = response?.status || (response?.success === false ? 400 : 200);
    res.status(statusCode).json(response);
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

exports.logout = async (req, res) => {
  try {
    const { token, user } = req;
    const response = await logoutService.logoutUser({
      token,
      env: user.env,
      exp: user.exp
    });

    const statusCode = response?.status || (response?.success === false ? 400 : 200);
    res.status(statusCode).json(response);
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

exports.requestOtp = async (req, res) => {
  try {
    const response = await forgotPasswordService.requestOtp(req.body);
    const statusCode = response?.status || (response?.success === false ? 400 : 200);
    res.status(statusCode).json(response);
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

exports.verifyOtp = async (req, res) => {
  try {
    const response = await forgotPasswordService.verifyOtp(req.body);
    const statusCode = response?.status || (response?.success === false ? 400 : 200);
    res.status(statusCode).json(response);
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const response = await forgotPasswordService.resetPassword(req.body);
    const statusCode = response?.status || (response?.success === false ? 400 : 200);
    res.status(statusCode).json(response);
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};
