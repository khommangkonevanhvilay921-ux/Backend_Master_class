export const authSchema = `
input LoginInput {
email: String!
password: String!
}

type User {
id: String
name: String
email: String
role: String
createdAt: Date
updatedAt: Date
}

type JwtPayload {
accessToken: String
user: User
}

type LoginRespone {
success: Boolean!
message: String
data: JwtPayload
}

input RegisterInput{
name:String!
email:String!
password:String!
}

type RegisterResponse{
success: Boolean!
message: String
data: User
}


type Mutation {
login(data: LoginInput!): LoginRespone
register(data : RegisterInput!):RegisterResponse
}
`;
