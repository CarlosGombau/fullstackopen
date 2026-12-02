import { useState, useEffect } from 'react'
import {
  Routes,
  Route,
  Navigate,
  useMatch,
  useNavigate
} from 'react-router-dom'

import BlogForm from './components/BlogForm'
import BlogList from './components/BlogList'
import BlogView from './components/BlogView'
import LoginForm from './components/LoginForm'
import Navigation from './components/Navigation'
import Notification from './components/Notification'
import { Page, Title, GlobalStyle } from './styles'
import blogService from './services/blogs'
import loginService from './services/login'

const App = () => {
  const [blogs, setBlogs] = useState([])

  // The user starts as the one saved in the local storage (or null)
  const [user, setUser] = useState(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    return loggedUserJSON ? JSON.parse(loggedUserJSON) : null
  })

  // The fields of the login form
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  // null = no message, otherwise { text: '...', type: 'success' or 'error' }
  const [notification, setNotification] = useState(null)

  // navigate('/') sends the user to another page
  const navigate = useNavigate()

  // If the address is /blogs/something, find that blog
  const match = useMatch('/blogs/:id')
  const blog = match ? blogs.find((b) => b.id === match.params.id) : null

  // Fetch the blogs once, when the app starts
  useEffect(() => {
    const fetchBlogs = async () => {
      const initialBlogs = await blogService.getAll()
      setBlogs(initialBlogs)
    }

    fetchBlogs()
  }, [])

  // Keep the token of the blog service in sync with the logged-in user
  useEffect(() => {
    blogService.setToken(user ? user.token : null)
  }, [user])

  // Shows a message for 5 seconds
  const showNotification = (text, type) => {
    setNotification({ text, type })
    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  const handleLogin = async (event) => {
    event.preventDefault() // stop the page from reloading

    try {
      const loggedUser = await loginService.login({ username, password })

      // Save the user in the browser so the login is "permanent"
      window.localStorage.setItem(
        'loggedBlogappUser',
        JSON.stringify(loggedUser)
      )

      setUser(loggedUser)
      setUsername('')
      setPassword('')
      navigate('/') // after logging in, go to the list of blogs
    } catch {
      showNotification('wrong username or password', 'error')
    }
  }

  const handleLogout = () => {
    // Remove the saved user so the browser does not remember it
    window.localStorage.removeItem('loggedBlogappUser')
    setUser(null)
    navigate('/') // after logging out, go to the list of blogs
  }

  // Create a new blog. It returns true if it worked and false if it did not
  const addBlog = async (blogObject) => {
    try {
      const createdBlog = await blogService.create(blogObject)

      setBlogs((current) => current.concat(createdBlog))
      showNotification(
        `a new blog ${createdBlog.title} by ${createdBlog.author} added`,
        'success'
      )
      navigate('/') // after creating a blog, go to the list of blogs
      return true
    } catch (error) {
      showNotification(
        error.response?.data?.error || 'could not create the blog',
        'error'
      )
      return false
    }
  }

  // Add one like to a blog (only for logged-in users)
  const handleLike = async (blogToLike) => {
    if (!user) {
      return
    }

    try {
      // The backend replaces the blog, so we send all its fields
      const updatedBlog = await blogService.update(blogToLike.id, {
        user: blogToLike.user ? blogToLike.user.id : undefined,
        likes: blogToLike.likes + 1,
        author: blogToLike.author,
        title: blogToLike.title,
        url: blogToLike.url
      })

      setBlogs((current) =>
        current.map((b) => (b.id === blogToLike.id ? updatedBlog : b))
      )
    } catch {
      showNotification('could not update the likes', 'error')
    }
  }

  // Delete a blog after asking for confirmation
  const handleDelete = async (blogToDelete) => {
    if (
      !window.confirm(
        `Remove blog ${blogToDelete.title} by ${blogToDelete.author}`
      )
    ) {
      return
    }

    try {
      await blogService.remove(blogToDelete.id)

      setBlogs((current) => current.filter((b) => b.id !== blogToDelete.id))
      showNotification(`blog ${blogToDelete.title} removed`, 'success')
      navigate('/') // after deleting a blog, go to the list of blogs
    } catch (error) {
      showNotification(
        error.response?.data?.error || 'could not remove the blog',
        'error'
      )
    }
  }

  return (
    <Page>
      <GlobalStyle />
      <Navigation user={user} handleLogout={handleLogout} />

      <Title>blog app</Title>

      <Notification notification={notification} />

      <Routes>
        <Route path="/" element={<BlogList blogs={blogs} />} />

        <Route
          path="/blogs/:id"
          element={
            <BlogView
              blog={blog}
              user={user}
              handleLike={handleLike}
              handleDelete={handleDelete}
            />
          }
        />

        {/* Only logged-in users can create blogs */}
        <Route
          path="/create"
          element={
            user ? (
              <BlogForm createBlog={addBlog} />
            ) : (
              <Navigate replace to="/login" />
            )
          }
        />

        <Route
          path="/login"
          element={
            user ? (
              <Navigate replace to="/" />
            ) : (
              <LoginForm
                handleLogin={handleLogin}
                username={username}
                handleUsernameChange={(event) =>
                  setUsername(event.target.value)
                }
                password={password}
                handlePasswordChange={(event) =>
                  setPassword(event.target.value)
                }
              />
            )
          }
        />
      </Routes>
    </Page>
  )
}

export default App