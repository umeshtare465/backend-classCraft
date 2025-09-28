import UserModel from "../models/user.js";
import bcrypt from "bcrypt";

export const createuser = async function (req, res) {
  try {
    let { username, name, email, password } = req.body;

    let user = await userModel.findOne({ email });
    if (user) return res.status(400).json({ error: "User already registered" });

    bcrypt.genSalt(10, function (err, salt) {
      bcrypt.hash(password, salt, async function (err, hash) {
        let user = await userModel.create({
          username,
          name,
          password: hash,
          email,
        });

        var token = jwt.sign({ email: email }, "shhhhh");

        res.cookie("token", token, {
          httpOnly: true,
          maxAge: 24 * 60 * 60 * 1000,
        });

        res.status(201).json({ message: "User registered", user });
      });
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const signout = (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
};

export const login = async function (req, res) {
  let { email, password } = req.body;
  let user = await userModel.findOne({ email });
  if (!user) return res.status(500).send("something went wrong");

  bcrypt.compare(password, user.password, function (err, result) {
    if (result) {
      var token = jwt.sign({ email: email, userid: user._id }, "shhhhh");
      res.cookie("token", token);

      res.status(200).redirect("/profile");
    } else {
      res.redirect("/login");
    }
  });
};
export let isLoggedIn = function (req, res, next) {
  if (req.cookies.token === "") {
    res.send("you must logged in");
  } else {
    let data = jwt.verify(req.cookies.token, "shhhhh");
    req.user = data;
    next();
  }
};
