import { useContext } from "react"
import { Button, Image } from "react-bootstrap"
import { favouritesContext } from "../../context/favouritesContext"

const CountryListItem = ({ country, showRemove = false }) => {
  const { addToFavourites, removeFromFavourites } =
    useContext(favouritesContext)

  const { name, flags, population, region } = country
  return (
    <tr>
      <td>{name.official}</td>
      <td>{population}</td>
      <td>{region}</td>
      <td className="d-flex justify-content-center">
        <Image src={flags.png} alt={flags.alt} thumbnail />
      </td>
      <td>
        {!showRemove && (
          <Button variant="success" onClick={() => addToFavourites(country)}>
            Add to Favourites
          </Button>
        )}
        {showRemove && (
          <Button
            variant="danger"
            onClick={() => removeFromFavourites(country)}
          >
            Remove from Favourites
          </Button>
        )}
      </td>
    </tr>
  )
}

export default CountryListItem
