import { Table } from "react-bootstrap"
import CountryListItem from "./CountryListItem"

const CountriesList = ({ countries, favouritesActions = false }) => {
  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>Name</th>
          <th>Population</th>
          <th>Region</th>
          <th>Flag</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {countries.map((country) => {
          const { name } = country
          return (
            <CountryListItem
              key={name.official}
              country={country}
              showRemove={favouritesActions}
            />
          )
        })}
      </tbody>
    </Table>
  )
}

export default CountriesList
