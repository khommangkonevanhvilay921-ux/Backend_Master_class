import { GraphqlContext } from "./../../../graphql/context";
import { responseError } from "../../../utils/responses";
import { getUserByIdService } from "../service/user.services";

export const userResolver = {
    Query: {
        user: async (_: any, { id }: { id: number }, context: GraphqlContext) => {
            if (!context.user?.id) return responseError("Unauthorized");
            const _res = await getUserByIdService(id);
            return _res;
        },
    },
};

