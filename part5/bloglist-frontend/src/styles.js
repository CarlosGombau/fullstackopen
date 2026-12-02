import styled, { createGlobalStyle } from 'styled-components'
import { Link } from 'react-router-dom'

// Styles for the whole page
export const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    background: #f4f6f8;
    font-family: system-ui, sans-serif;
    color: #1f2933;
  }
`

export const Page = styled.div`
  max-width: 760px;
  margin: 0 auto;
  padding: 1.5rem;
`

export const Title = styled.h1`
  font-size: 1.8rem;
  margin: 0 0 1rem;
`

// A button. With the prop $danger it is red (the "$" means that
// the prop is only for the style and it is not sent to the HTML)
export const Button = styled.button`
  background: ${(props) => (props.$danger ? '#c0392b' : '#2563eb')};
  color: white;
  font-size: 1rem;
  padding: 0.45em 1.1em;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    opacity: 0.85;
  }
`

// 5.29: forms
export const Form = styled.form`
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
  max-width: 400px;
`

export const Label = styled.label`
  display: block;
  font-weight: 600;
  margin-bottom: 1rem;
`

export const Input = styled.input`
  display: block;
  width: 100%;
  box-sizing: border-box;
  margin-top: 0.35rem;
  padding: 0.55em 0.7em;
  font-size: 1rem;
  border: 1px solid #9aa5b1;
  border-radius: 6px;

  &:focus {
    outline: 2px solid #2563eb;
    border-color: transparent;
  }
`

// 5.30: navigation bar
export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 1rem;
  background: #1f2937;
  color: white;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
`

export const NavLink = styled(Link)`
  color: white;
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`

// The right side of the navigation bar (the user and the logout button)
export const NavUser = styled.span`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-left: auto;
`

// 5.30: notifications. We keep the text colors "red" and "green"
// so the Playwright test of the error color still works
export const NotificationBox = styled.div`
  color: ${(props) => (props.$error ? 'red' : 'green')};
  background: ${(props) => (props.$error ? '#fdecea' : '#e8f5e9')};
  border: 2px solid currentColor;
  border-radius: 6px;
  padding: 0.75rem 1rem;
  margin-bottom: 1rem;
  font-size: 1.1rem;
`

// 5.31: the list and the view of a blog
export const Card = styled.div`
  background: white;
  padding: 1rem 1.25rem;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
  margin-bottom: 0.75rem;
`

export const BlogLink = styled(Link)`
  color: #2563eb;
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`

export const BlogTitle = styled.h2`
  margin: 0 0 0.5rem;
`

export const Meta = styled.div`
  color: #52606d;
  margin: 0.5rem 0;
`

export const LikeCount = styled.span`
  font-weight: 700;
  color: #1f2933;
`