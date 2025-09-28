import {
  createuser,
  login,
  isLoggedIn,
  signout,
} from "../controllers/user.controllers.js";
import express from "express";

const user = express.Router();
// user.get("/signup");

user.post("/signup", createuser);
user.post("/login", login);
user.post("/logout", signout);

export default user;
