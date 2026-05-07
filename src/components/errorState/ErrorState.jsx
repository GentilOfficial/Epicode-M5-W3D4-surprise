import { Alert } from "react-bootstrap"

const ErrorState = ({ message }) => {
  return (
    <Alert variant="danger">
      <Alert.Heading>You got an error!</Alert.Heading>
      <p>{message}</p>
    </Alert>
  )
}

export default ErrorState
