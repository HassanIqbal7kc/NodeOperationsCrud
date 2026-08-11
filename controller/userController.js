const getAllUsersService = require("../services/user/getAllUsersService"); 
const getUserByIdService = require("../services/user/getUserByIdService"); 
const updateUserService = require("../services/user/updateUserService");
const deleteUserService = require("../services/user/deleteUserService");
const updatePasswordService = require("../services/user/updatePasswordService");

exports.getAllUsers = async (req, res) => {
  try {
    const response = await getAllUsersService.getAllUsers(req);
    const statusCode = response?.status || (response?.success === false ? 400 : 200);
    res.status(statusCode).json(response);
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const response = await getUserByIdService.getUserById(req);
    const statusCode = response?.status || (response?.success === false ? 400 : 200);
    res.status(statusCode).json(response);
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const response = await updateUserService.updateUser(req);
    const statusCode = response?.status || (response?.success === false ? 400 : 200);
    res.status(statusCode).json(response);
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { userId, env } = req.user;
    const response = await deleteUserService.deleteUser(userId, env);
    const statusCode = response?.status || (response?.success === false ? 400 : 200);
    res.status(statusCode).json(response);
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

exports.updatePassword = async (req, res) => {
  try {
    const response = await updatePasswordService.updatePassword(req);
    const statusCode = response?.status || (response?.success === false ? 400 : 200);
    res.status(statusCode).json(response);
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};