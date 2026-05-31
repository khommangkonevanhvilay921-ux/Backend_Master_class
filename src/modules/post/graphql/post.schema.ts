export const postSchema = `
  input PostInput {
    title: String!
    content: String!
    published: Boolean!
    author_id: Int!
  }

  type Post {
    id: ID
    title: String
    content: String
    published: Boolean
    author: User 
    createdAt: Date
    updatedAt: Date
  }

  type PostResponse {
    success: Boolean!
    message: String
    data: Post
  }

  input PostQuery {
    keyword: String
    author_id: Int
    published: Boolean
    page: Int
    limit: Int
  }

   type PostResponseMany {
    success: Boolean
    message: String
    data: [Post]
    pagination: PaginationMeta
  }

  type Query {
  getPost(id: Int!): PostResponse
  getManyPost(data: PostQuery): PostResponseMany
  }

  type Mutation {
    createPost(data: PostInput): PostResponse
    delatePost(id:Int) : PostResponse
  }
`