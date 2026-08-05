import { type Request, type Response } from "express";
import { prisma } from "../db/prisma.js";
import { z } from "zod";
import { logger } from "../lib/logging.js";

const postType = z.object({
  title: z.string().trim().min(1, "title is required"),
  description: z.string().default(""),
});
const userId: number = 1;

export const createPost = async (req: Request, res: Response) => {
  try {
    logger.info("Create post endpoint hit");
    const parsed = postType.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: "validation failed!",
        errors: parsed.error.flatten().fieldErrors,
      });
    }
    //new post
    const { title, description } = parsed.data;
    const newPost = await prisma.post.create({
      data: {
        title,
        description,
        userId,
      },
    });
    return res.status(201).json({
      message: "post created successfully!",
      newPost,
    });
  } catch (error) {
    logger.error("failed to create posts!");
    return res.status(500).json({
      message: "internal server error!",
    });
  }
};

export const getPosts = async (req: Request, res: Response) => {
  try {
    const allPosts = await prisma.post.findMany({
      where: {
        userId: userId,
      },
    });
    if (allPosts.length < 1) {
      return res.status(200).json({ allPosts: [] });
    }
    return res.status(200).json({
      allPosts,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error!",
    });
  }
};
