import { Col, Form, Row } from "react-bootstrap"

const SearchField = ({ setSearch }) => {
  const onInputChange = (e) => {
    const { value } = e.target
    setSearch(value)
  }

  return (
    <Row>
      <Col>
        <Form>
          <Form.Group>
            <Form.Label>Country name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Italy"
              onChange={onInputChange}
            />
          </Form.Group>
        </Form>
      </Col>
    </Row>
  )
}

export default SearchField
