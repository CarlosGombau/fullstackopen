import { Link } from 'react-router-dom'

// The navigation bar: links, and the logout button when a user is logged in
const Navigation = ({ user, handleLogout }) => {
  const navStyle = {
    background: 'lightgrey',
    padding: 10,
    marginBottom: 10
  }

  const linkStyle = {
    paddingRight: 10
  }

  return (
    <nav style={navStyle}>
      <Link style={linkStyle} to="/">
        blogs
      </Link>

      {/* Only logged-in users can create blogs */}
      {user && (
        <Link style={linkStyle} to="/create">
          create new
        </Link>
      )}

      {user ? (
        <span>
          {user.name} logged in <button onClick={handleLogout}>logout</button>
        </span>
      ) : (
        <Link style={linkStyle} to="/login">
          login
        </Link>
      )}
    </nav>
  )
}

export default Navigation