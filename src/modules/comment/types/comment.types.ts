import { InputPaginationDto } from "../../../types";

export interface CreateCommentDto {
    content: string;
    post_id: number;   
    author_id: number; 
}

export interface CommentQueryDto extends InputPaginationDto {
    keyword?: string;
    author_id?:number;
}
