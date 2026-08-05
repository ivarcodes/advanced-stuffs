import { type Request, type Response } from "express";
import { prisma } from "../db/prisma.js";
import bcrypt from "bcrypt";
interface registerBody {
  name: string;
  email: string;
  password: string;
}
export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password }: registerBody = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "all fields are required!",
      });
    }
    //check if user exists!
    const isUserexists = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    if (isUserexists) {
      return res.status(400).json({
        message: "invalid user or email!",
      });
    }

    //hash the password
    const hashedPasss = await bcrypt.hash(password, 10);
    const newUser: registerBody = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPasss,
      },
    });

    return res.status(201).json({
      message: "user registered successfully!",
      newUser: {
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (err) {
    return res.status(500).json({
      message: "internal server error!",
    });
  }
};
