# Advanced Stuffs

A collection of advanced coding projects and experiments.

## Projects

### [pg](./pg) - Node.js + Express + Prisma API

A Node.js REST API built with:

- **Express** - web framework
- **PostgreSQL** - database (`pg` client + raw SQL)
- **Prisma** - ORM with migrations
- **Redis** - caching layer
- **bcrypt** - password hashing
- **Cluster module** - multi-core worker processes

**Endpoints:**

| Method | Endpoint                 | Description      |
| ------ | ------------------------ | ---------------- |
| GET    | `/health`                | DB health check  |
| POST   | `/api/users/register`    | Register a user  |
| POST   | `/api/users/login`       | Login            |
| POST   | `/api/posts`             | Create a post    |
| GET    | `/api/posts`             | List all posts   |
| GET    | `/api/posts/:postId`     | Get post by id   |
| PUT    | `/api/posts/:postId`     | Update a post    |
| DELETE | `/api/posts/:postId`     | Delete a post    |

#### Getting started

```bash
cd pg
npm install
# set up .env (see .env.example / .env)
npm run migrate
npm run dev
```

## License

ISC
