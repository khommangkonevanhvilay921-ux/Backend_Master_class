import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
//import { userRouter } from './routes/user.routes';
import { AppDataSource } from './db/data-source';
require('dotenv').config()
import "dotenv";
import { userRouter } from './modules/user/routes/user-routes';
import { authRouters } from './modules/auth/routes/auth-routes';
import { postRouters } from './modules/post/routes/post.routess';
import { commnetRouter } from './modules/comment/routes/comment.routess';
import { ApolloServer } from '@apollo/server';
import { schemas } from './graphql/schemas';
import { resolvers } from './graphql/resolvers';
import { expressMiddleware } from '@as-integrations/express5';
import { createContext } from './graphql/context';


export const app = express();

const startServer = async () => {
    //initial
    await AppDataSource.initialize().then(() => {
        console.log("connected")
    }).catch((err: Error) => {
        console.log("Cannot connect DB " + err);
    });

    // create qraphql
    const apolloServer = new ApolloServer({
        typeDefs: schemas,
        resolvers: resolvers,
    });
    await apolloServer.start();
    app.use(
        "/qraphql",
        express.json(),
        expressMiddleware(apolloServer, {
        context: createContext,
        }),
    );

    // ── Middleware ─────────────────────────────────────
    app.use(helmet());          // ຄວາມປອດໄພ HTTP headers
    app.use(cors());            // ອະນຸຍາດ cross-origin
    app.use(morgan('dev'));      // log ທຸກ request
    app.use(express.json());    // ແປ JSON body → req.body

    // ── Routes ─────────────────────────────────────────
    app.use('/api/users', userRouter);
    app.use('/api/auths', authRouters);
    app.use("/api/posts", postRouters);
    app.use("/api/comments", commnetRouter);

    // ── Global Error Handler ────────────────────────────
    app.use(
        (
            err: Error,
            req: express.Request,
            res: express.Response,
            next: express.NextFunction
        ) => {
            console.error(err.stack);
            res.status(500).json({ success: false, message: err.message });
        });

    app.listen(3000, () => {
        console.log("server running on HTTP on http://localhost:3000");
        console.log("server running on HTTP on http://localhost:3000/qraphql");
    })
}

startServer();