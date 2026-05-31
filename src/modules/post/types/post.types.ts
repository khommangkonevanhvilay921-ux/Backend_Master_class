import { InputPaginationDto } from './../../../types/index';

export interface CreatePostDto {
    title: string;
    content: string;
    published: boolean;
    author_id: number;
}

export interface PostQueryDto extends InputPaginationDto {
    keyword?: string;
    author_id?:number;
    published:string;
}

export interface UpdatePostDto {
    title: string;
    content: string;
    published: boolean;
    author_id: number;
}