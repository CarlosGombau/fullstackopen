import { Card, BlogTitle, Meta, LikeCount, Button } from '../styles'

// The view of ONE blog. "user" is the logged-in user (or null)
const BlogView = ({ blog, user, handleLike, handleDelete }) => {
  // The blog does not exist (or it has not been loaded yet)
  if (!blog) {
    return null
  }

  // Only the creator of the blog can delete it
  const isCreator =
    Boolean(user) && Boolean(blog.user) && blog.user.username === user.username

  return (
    <Card>
      <BlogTitle>
        {blog.title} {blog.author}
      </BlogTitle>

      <Meta>
        <a href={blog.url}>{blog.url}</a>
      </Meta>

      <Meta>
        <LikeCount>{`${blog.likes} likes`}</LikeCount>{' '}
        {/* Only logged-in users can like */}
        {user && <Button onClick={() => handleLike(blog)}>like</Button>}
      </Meta>

      {/* Old blogs (from before the users existed) have no user */}
      <Meta>added by {blog.user ? blog.user.name : 'unknown'}</Meta>

      {isCreator && (
        <Button $danger onClick={() => handleDelete(blog)}>
          remove
        </Button>
      )}
    </Card>
  )
}

export default BlogView