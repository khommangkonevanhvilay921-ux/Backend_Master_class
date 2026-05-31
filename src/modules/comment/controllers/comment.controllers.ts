import { getCommentService } from './../services/comment.services';
import { Request, Response } from "express";
import { createCommentService } from "../services/comment.services";
import { PostQueryDto } from "../../post/types/post.types";

export const createCommentContreller = async (req: Request, res: Response) => {
    const data = req.body;

    const _res = await createCommentService(data);

    res.status(!_res.success ? 401 : 200).json(_res);
}

export const getCommentController = async (req: Request, res: Response) => {
    const query = {
        page: Number(req.query.page) || 1,
        limit: Number(req.query.limit) || 10,
        keyword: req.query.keyword,
    } as PostQueryDto;
    const _res = await getCommentService(query);

    res.status(200).json(_res);
}