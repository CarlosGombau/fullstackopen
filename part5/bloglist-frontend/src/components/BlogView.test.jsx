import { describe, test, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogView from './BlogView'

// The blog we use in all the tests (created by "carlos")
const blog = {
  id: '1',
  title: 'Testing React components',
  author: 'Test Author',
  url: 'https://example.com/testing',
  likes: 7,
  user: { id: 'u1', username: 'carlos', name: 'Carlos' }
}

const creator = { username: 'carlos', name: 'Carlos', token: 'token1' }
const otherUser = { username: 'other', name: 'Other User', token: 'token2' }

describe('<BlogView />', () => {
  test('shows the information to unauthenticated users, without buttons', () => {
    render(
      <BlogView
        blog={blog}
        user={null}
        handleLike={vi.fn()}
        handleDelete={vi.fn()}
      />
    )

    expect(screen.getByText(/Testing React components/)).toBeInTheDocument()
    expect(screen.getByText('https://example.com/testing')).toBeInTheDocument()
    expect(screen.getByText('7 likes')).toBeInTheDocument()
    expect(screen.getByText(/added by Carlos/)).toBeInTheDocument()

    // No buttons at all
    expect(screen.queryByRole('button')).toBeNull()
  })

  test('shows only the like button to a user who is not the creator', () => {
    render(
      <BlogView
        blog={blog}
        user={otherUser}
        handleLike={vi.fn()}
        handleDelete={vi.fn()}
      />
    )

    expect(screen.getByRole('button', { name: 'like' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'remove' })).toBeNull()
  })

  test('shows the like and the remove buttons to the creator', () => {
    render(
      <BlogView
        blog={blog}
        user={creator}
        handleLike={vi.fn()}
        handleDelete={vi.fn()}
      />
    )

    expect(screen.getByRole('button', { name: 'like' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'remove' })).toBeInTheDocument()
  })

  test('calls the like handler twice if the like button is clicked twice', async () => {
    const mockHandler = vi.fn()
    const user = userEvent.setup()

    render(
      <BlogView
        blog={blog}
        user={otherUser}
        handleLike={mockHandler}
        handleDelete={vi.fn()}
      />
    )

    const likeButton = screen.getByRole('button', { name: 'like' })
    await user.click(likeButton)
    await user.click(likeButton)

    expect(mockHandler).toHaveBeenCalledTimes(2)
  })
})