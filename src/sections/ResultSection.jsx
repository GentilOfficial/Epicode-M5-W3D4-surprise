import { Col, Row } from "react-bootstrap"
import CountriesList from "../components/countriesList/CountriesList"
import EmptyState from "../components/emptyState/EmptyState"
import ErrorState from "../components/errorState/ErrorState"
import LoadingSpinner from "../components/loadingSpinner/LoadingSpinner"

const ResultSection = ({ countries, isLoading, errors }) => {
  return (
    <>
      <Row className="mt-5">
        <h2 className="display-4 fw-bold m-0">Results</h2>
      </Row>
      <Row>
        {isLoading && (
          <Col className="d-flex justify-content-center my-4">
            <LoadingSpinner />
          </Col>
        )}
        {!isLoading && errors && (
          <Col className="my-4">
            <ErrorState message={errors} />
          </Col>
        )}
        {!isLoading && !errors && countries.length === 0 && (
          <Col className="my-4">
            <EmptyState
              message={
                "There are no countries to display at the moment. Try to search something..."
              }
            />
          </Col>
        )}
        {!isLoading && !errors && countries.length > 0 && (
          <Col className="my-4">
            <CountriesList countries={countries} />
          </Col>
        )}
      </Row>
    </>
  )
}

export default ResultSection
