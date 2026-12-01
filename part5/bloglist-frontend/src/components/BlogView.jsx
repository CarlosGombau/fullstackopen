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
    <div>
      <h2>
        {blog.title} {blog.author}
      </h2>

      <div>
        <a href={blog.url}>{blog.url}</a>
      </div>

      <div>
        <span>{`${blog.likes} likes`}</span>{' '}
        {/* Only logged-in users can like */}
        {user && <button onClick={() => handleLike(blog)}>like</button>}
      </div>

      {/* Old blogs (from before the users existed) have no user */}
      <div>added by {blog.user ? blog.user.name : 'unknown'}</div>

      {isCreator && <button onClick={() => handleDelete(blog)}>remove</button>}
    </div>
  )
}

export default BlogView