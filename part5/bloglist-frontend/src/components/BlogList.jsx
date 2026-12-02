import { Card, BlogLink } from '../styles'

// The list of all the blogs, sorted by likes (the most liked first)
const BlogList = ({ blogs }) => {
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)

  return (
    <div>
      <h2>blogs</h2>

      {sortedBlogs.map((blog) => (
        <Card key={blog.id} className="blog">
          <BlogLink to={`/blogs/${blog.id}`}>
            {blog.title} {blog.author}
          </BlogLink>
        </Card>
      ))}
    </div>
  )
}

export default BlogList