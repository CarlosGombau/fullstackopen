import { Form, Label, Input, Button } from '../styles'

// The login form: the values and handlers come from App
const LoginForm = ({
  handleLogin,
  username,
  handleUsernameChange,
  password,
  handlePasswordChange
}) => {
  return (
    <Form onSubmit={handleLogin}>
      <h2>Log in to application</h2>

      <Label>
        username
        <Input
          type="text"
          value={username}
          name="Username"
          data-testid="username"
          onChange={handleUsernameChange}
        />
      </Label>

      <Label>
        password
        <Input
          type="password"
          value={password}
          name="Password"
          data-testid="password"
          onChange={handlePasswordChange}
        />
      </Label>

      <Button type="submit">login</Button>
    </Form>
  )
}

export default LoginForm