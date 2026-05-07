import { useContext } from "react"
import { Col, Row } from "react-bootstrap"
import CountriesList from "../components/countriesList/CountriesList"
import EmptyState from "../components/emptyState/EmptyState"
import { favouritesContext } from "../context/favouritesContext"

const FavouritesSection = () => {
  const { favourites } = useContext(favouritesContext)
  return (
    <>
      <Row className="mt-5">
        <h2 className="display-4 fw-bold m-0">Favourites</h2>
      </Row>
      <Row>
        <Col className="my-4">
          {favourites.length === 0 ? (
            <EmptyState
              message={
                "You don't have any countries in your favorites. When you add some, they'll appear here."
              }
            />
          ) : (
            <CountriesList countries={favourites} favouritesActions />
          )}
        </Col>
      </Row>
    </>
  )
}

export default FavouritesSection
