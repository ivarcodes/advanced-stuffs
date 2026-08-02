import { RedisClient } from "redis";
import { prisma } from "../db/prisma.js";
import redisClient from "../lib/redis.js";
import { json } from "express";

const authorId = 1;

const deleteKeysAfterMutation = async (id, authorId) => {
  await redisClient.del(`posts:author${authorId}`);
  await redisClient.del(`posts:id${id}`);
};
export const createPost = async (req, res) => {
  try {
    const { title, description } = req.body;

    //this tihns is called cache invalidations (to remove the old data before something is created!)

    if (!title || !description) {
      return res.status(400).json({
        msg: "all fields are required!",
      });
    }
    const newPost = await prisma.post.create({
      data: {
        title: title,
        description: description,
        authorId: authorId,
      },
    });
    const cacheKey = `posts:author:${authorId}`;
    await redisClient.del(cacheKey);

    return res.status(201).json({
      msg: "post created successfully!",
      newPost,
    });
  } catch (err) {
    return res.status(500).json({
      msg: "internal server error!",
    });
  }
};

export const getPostById = async (req, res) => {
  try {
    const { postId } = req.params;

    if (!postId) {
      return res.status(400).json({
        message: "post id is required!",
      });
    }
    const id = Number(postId);
    if (Number.isNaN(id)) {
      return res.status(400).json({
        message: "invalid post id!",
      });
    }

    const cacheKey = `posts:id:${id}`;
    const cachedPost = await redisClient.get(cacheKey);

    if (cachedPost) {
      return res.status(200).json({
        message: "fetched from the cache",
        cachedPost: JSON.parse(cachedPost),
      });
    }

    //check posts exists
    const post = await prisma.post.findUnique({
      where: {
        id,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!post) {
      return res.status(404).json({
        message: "post not found!",
      });
    }
    const jitterTime = Math.floor(Math.random() * 300);
    const expireTime = 3600 + jitterTime;
    await redisClient.setEx(cacheKey, expireTime, JSON.stringify(post));
    if (!post) {
      return res.status(404).json({
        message: "post not found!",
      });
    }
    return res.status(200).json({
      post,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "internal server error!",
    });
  }
};

export const fetchAllPosts = async (req, res) => {
  try {
    const cacheKey = `posts:author:${authorId}`;
    const cachedposts = await redisClient.get(cacheKey);
    //cache check
    if (cachedposts) {
      return res.status(200).json({
        message: "Post fetched from cache",
        posts: JSON.parse(cachedposts),
      });
    }
    //if no cache then fetch and send the data from the db
    const posts = await prisma.post.findMany({
      where: {
        authorId: authorId,
      },
    });

    const finalPosts = posts || [];
    //storing the cache of the fetched data;
    const jitterTime = Math.floor(Math.random() * 300);
    const expirationTime = 3600 + jitterTime;
    const lockKey = `lockKey:lock${authorId}`;
    await redisClient.set(lockKey, "locked");
    await redisClient.setEx(
      cacheKey,
      expirationTime,
      JSON.stringify(finalPosts),
    );

    if (!posts) {
      return res.status(200).json({
        posts: [],
      });
    }
    return res.status(200).json({
      message: "post fetched successfully!",
      posts: finalPosts,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "internal server error!",
    });
  }
};
export const updatePosts = async (req, res) => {
  try {
    const { postId } = req.params;
    const { title, description } = req.body;

    if (!postId) {
      return res.status(400).json({
        message: "requires post id",
      });
    }
    const id = Number(postId);
    if (Number.isNaN(id)) {
      return res.status(400).json({
        message: "invalid post id!",
      });
    }
    const data = {
      title,
      description,
    };
    const updatedPost = await prisma.post.update({
      where: {
        id,
      },
      data,
    });
    await deleteKeysAfterMutation(id, authorId);
    return res.status(200).json({
      message: "post updated successfully!",
      updatedPost,
    });
  } catch (error) {
    return res.status(500).json({ msg: "internal server error!" });
  }
};

export const deletePost = async (req, res) => {
  try {
    const { postId } = req.params;
    if (!postId) {
      return res.status(400).json({
        msg: "post id is required!",
      });
    }
    const id = Number(postId);
    if (Number.isNaN(id)) {
      return res.status(400).json({
        msg: "invalid post id!",
      });
    }
    await prisma.post.delete({
      where: {
        id,
      },
    });
    await deleteKeysAfterMutation(id, authorId);
    return res.status(200).json({
      msg: "post deleted successfully!",
    });
  } catch (error) {
    return res.status(500).json({
      msg: "internal server error!",
    });
  }
};

// const rateLimiter = async (req, res, next) => {
//   try {
//     const ip = req.ip;

//     const noOfReq = 10;
//     const key = `rateLimit:posts${ip}`;
//     const cachedIp = await redisClient.get(key);

//      if (cachedIp === null) {
//       await redisClient.setEx(key, 60, '1');
//       return next();
//     }

//     const currentCount = parseInt(cachedIp,10);
//     if(currentCount>noOfReq){
//         return res.status(429).json({
//             message:"rate limited reached baby come back later!"
//         })    }
//       const newCount = currentCount + 1;
//       await redisClient.setEx(key, 60, String(newCount));

//         next();//this saying all good man just move the asses to front...

//   } catch (err) {
//     console.log(err);
//     return res.status(500).json({
//       message: "internal server error!",
//     });
//   }
// };
