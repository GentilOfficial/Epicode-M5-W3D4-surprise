import { Alert } from "react-bootstrap"

const EmptyState = ({ message }) => {
  return (
    <Alert variant="secondary">
      <Alert.Heading>Nothing to see...</Alert.Heading>
      <p>{message}</p>
    </Alert>
  )
}

export default EmptyState
