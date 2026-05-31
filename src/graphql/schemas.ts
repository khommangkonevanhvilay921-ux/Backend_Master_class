import { authSchema } from "../modules/auth/graphql/auth.schema";
import { commentSchemas } from "../modules/comment/graphql/comment.schema";
import { postSchema } from "../modules/post/graphql/post.schema";
import { userSchema } from "../modules/user/graphql/user.schemas";

export const schemas = `#qraphql
scalar Date

type PaginationMeta {
    total: Int!
    limit: Int!
    page: Int!
    totalPages: Int
  }

${authSchema}
${userSchema}
${postSchema}
${commentSchemas}
`;