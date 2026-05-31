export const commentSchemas = `
type Comment {
id: ID
context: String
author_id: Int
post_id: Int
createAt: Date
UpdateAt: Date
}

input CommentInput{
keyword: String
author_id: Int
page: Int
limit: Int
}

 type CommentResponseMany {
    success: Boolean
    message: String
    data: [Comment]
    pagination: PaginationMeta
  }

type Query {
getComment(data:CommentInput):CommentResponseMany
}
`