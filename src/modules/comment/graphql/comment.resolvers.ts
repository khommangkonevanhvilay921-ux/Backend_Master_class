import { GraphqlContext } from "../../../graphql/context";
import { responseError } from "../../../utils/responses";
import { getCommentService } from "../services/comment.services";
import { CommentQueryDto } from "../types/comment.types";

export const commentResolver =  {
    Query:{
        getComment: async (_: any, { data }: { data: CommentQueryDto }, context: GraphqlContext) => {
            if(!context.user?.id) {
                return responseError("Unauthorized")
            }
            const _res = await getCommentService(data);
            return _res;
        }
    }
}