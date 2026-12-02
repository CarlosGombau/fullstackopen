import { NotificationBox } from '../styles'

// Shows a message: green for success, red for error
const Notification = ({ notification }) => {
  if (notification === null) {
    return null
  }

  return (
    <NotificationBox $error={notification.type === 'error'}>
      {notification.text}
    </NotificationBox>
  )
}

export default Notification