import { createPostService, getPostByIdService } from "../services/post.services"
import { CreatePostDto } from "../types/post.types";

export const postResolverUpdate = {
    Query: {
        getPost: async(_:any, {id}:{id:number})=>{
            const _respone = await getPostByIdService(id);

            return _respone
        }
    }, 
    Mutation: {
        createPost: async(_:any, {data}:{data:CreatePostDto}) => {
            const _res = await createPostService(data);
            return _res;
        }
    }
}