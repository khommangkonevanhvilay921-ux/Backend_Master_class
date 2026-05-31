import { GraphqlContext } from "../../../graphql/context";
import { responseError } from "../../../utils/responses";
import { createPostService, deletePostService } from "../../post/services/post.services";
import { CreatePostDto } from "../../post/types/post.types";
import { loginService, registerService } from "../services/auth.services";
import { LoginDto, RegisterDto } from "../types/auth.types";

export const authResolver = {
    Mutation: {
        login: async (_: any, { data }: { data: LoginDto }) => {
            const _res = await loginService(data);
            return _res;
        },
        register: async (_: any, { data }: { data: RegisterDto }) => {
            const _res = await registerService(data);
            return _res;
        },
    },
    Query: {}
};
