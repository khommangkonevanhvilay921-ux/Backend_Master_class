import { AppDataSource } from "../../../db/data-source";
import { responseError, responseSuccessMany, responseSuccessOne } from "../../../utils/responses";
import { Comment } from "../entities/comment.entitis";
import { CreateCommentDto, CommentQueryDto } from "../types/comment.types";

const commentRep = AppDataSource.getRepository(Comment);

export const createCommentService = async (data: CreateCommentDto) => {
    const comment = commentRep.create(data);
    const save = await commentRep.save(comment);

    return responseSuccessOne("Comment successful", save);
}

export const getCommentService = async (query: CommentQueryDto) => {
    const db = commentRep
        .createQueryBuilder("comment")
        .leftJoinAndSelect("comment.author", "author")
        .leftJoinAndSelect("comment.post", "post")
    // ຄົ້ນຫາຈາກ content ຂອງ comment ຫຼື title ຂອງ post
    if (query.keyword) {
        db.where(
            "(comment.content LIKE :keyword OR post.title LIKE :keyword)",
            { keyword: `%${query.keyword}%` }
        );
    }

    db.skip((query.page - 1) * query.limit).take(Number(query.limit));

    const [comments, count] = await db.orderBy("comment.createdAt", "DESC").getManyAndCount();

    if(count === 0) return responseError("Comment not found");
    
    return responseSuccessMany(
        "Get comment success",
        comments.map((comment) => {
            return {
                ...comment,         // ✅ item ດຽວໃນ loop
                author: {
                    ...comment.author,   // ✅ author ຂອງ item ນັ້ນ
                    password: undefined
                }
            };
        }),
        {
            total: count,
            limit: query.limit,
            page: query.page,
        },
    );
}

/*  export const getAllPostsService = async (query: PostQueryDto) => {
     const db = postRep
         .createQueryBuilder("post")
         .leftJoinAndSelect("post.author", "author");
 
     if (query.keyword) {
         console.log({ keyword: query.keyword });
         db.where("(post.title LIKE :keyword OR post.content LIKE :keyword)", {
             keyword: `%${query.keyword}%`,
         });
     }
     db.skip(Number(query.page - 1) * query.limit).take(Number(query.limit));
     //console.log({ sql: db.getSql() });
 
     const [posts, count] = await db
         .orderBy("post.createdAt", "DESC")
         .getManyAndCount();
 
     return responseSuccessMany(
         "Get post success",
         posts.map((post) => {
             return { ...post, author: { ...post.author, password: undefined } };
         }),
         {
             total: count,
             limit: query.limit,
             page: query.page,
         },
     );
 }; */

