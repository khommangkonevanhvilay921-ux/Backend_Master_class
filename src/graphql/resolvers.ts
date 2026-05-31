import { authResolver } from "../modules/auth/graphql/auth.resolvers";
import { commentResolver } from "../modules/comment/graphql/comment.resolvers";
import { postResolverUpdate } from "../modules/post/graphql/resolver";
// import { postResolver } from "../modules/post/graphql/post.resolvers";
import { userResolver } from "../modules/user/graphql/user.resolvers";

export const resolvers = {
    ...authResolver,
    ...userResolver,
    // ...postResolver,
    ...commentResolver,
    ...postResolverUpdate
};