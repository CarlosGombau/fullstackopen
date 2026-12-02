import { useState } from 'react'
import { Form, Label, Input, Button } from '../styles'

// The form to create a blog. It keeps its own state;
// when it is submitted, it gives the data to App with createBlog
const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()

    const created = await createBlog({ title, author, url })

    // Clear the fields only if the blog was really created
    if (created !== false) {
      setTitle('')
      setAuthor('')
      setUrl('')
    }
  }

  return (
    <Form onSubmit={handleSubmit}>
      <h2>create new</h2>

      <Label>
        title
        <Input
          type="text"
          value={title}
          placeholder="title"
          onChange={(event) => setTitle(event.target.value)}
        />
      </Label>

      <Label>
        author
        <Input
          type="text"
          value={author}
          placeholder="author"
          onChange={(event) => setAuthor(event.target.value)}
        />
      </Label>

      <Label>
        url
        <Input
          type="text"
          value={url}
          placeholder="url"
          onChange={(event) => setUrl(event.target.value)}
        />
      </Label>

      <Button type="submit">create</Button>
    </Form>
  )
}

export default BlogForm