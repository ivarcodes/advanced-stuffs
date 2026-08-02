import { prisma } from "../db/prisma.js";
import dotenv from "dotenv/config";
import bcrypt from "bcrypt";

export const register = async (req, res) => {
  try {
    const { user, email, password } = req.body;
    if (!user || !email || !password) {
      return res.status(400).json({
        message: "All fields are required!",
      });
    }
    //check if user exists or not select email from user where email  = email;
    const userExists = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    if (userExists) {
      return res.status(400).json({
        message: "invalid username or email!",
      });
    }

    const hashedPass = await bcrypt.hash(password, 10);
    //hash the password
    const newUser = await prisma.user.create({
      data: {
        name: user,
        email: email,
        password: hashedPass,
      },
    });

    return res.status(201).json({
      message: "user registered successfully!",
      newUser,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "internal server error!",
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        msg: "all fields are required!",
      });
    }

    // if exists
    const userExists = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    if (!userExists) {
      return res.status(400).json({
        message: "invalid email or password!",
      });
    }
    const matchesPass = await bcrypt.compare(password, userExists.password);
    if (!matchesPass) {
      return res.status(400).json({
        message: "invalid email or password!",
      });
    }

    return res.status(200).json({
      msg: "login succesfully!",
    });
    //if password matches the in the db
  } catch (err) {
    return res.status(500).json({
      msg: "internal server error!",
    });
  }
};
