import { Nav, NavLink, NavUser, Button } from '../styles'

// The navigation bar: links, and the logout button when a user is logged in
const Navigation = ({ user, handleLogout }) => {
  return (
    <Nav>
      <NavLink to="/">blogs</NavLink>

      {/* Only logged-in users can create blogs */}
      {user && <NavLink to="/create">create new</NavLink>}

      {user ? (
        <NavUser>
          {user.name} logged in <Button onClick={handleLogout}>logout</Button>
        </NavUser>
      ) : (
        <NavUser>
          <NavLink to="/login">login</NavLink>
        </NavUser>
      )}
    </Nav>
  )
}

export default Navigation