import { useEffect, useState } from "react"
import { Container } from "react-bootstrap"
import SearchField from "./components/searchField/SearchField"
import { FavouritesProvider } from "./context/favouritesContext"
import FavouritesSection from "./sections/FavouritesSection"
import ResultSection from "./sections/ResultSection"

const App = () => {
  const [countries, setCountries] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState("")
  const [search, setSearch] = useState("")

  const getCountries = async (search) => {
    setIsLoading(true)
    setErrors("")
    try {
      const response = await fetch(
        `https://restcountries.com/v3.1/name/${search}`,
      )
      const data = await response.json()
      setCountries(data.slice(0, 10))
    } catch (e) {
      console.log(e)
      setErrors("An error occurred while searching for countries.")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (search) {
      getCountries(search)
    } else {
      setCountries([])
      setErrors("")
    }
  }, [search])

  return (
    <FavouritesProvider>
      <Container>
        <h1 className="display-3 my-4 fw-bold">Country Explorer</h1>
        <SearchField setSearch={setSearch} />
        <ResultSection
          countries={countries}
          isLoading={isLoading}
          errors={errors}
        />
        <FavouritesSection />
      </Container>
    </FavouritesProvider>
  )
}

export default App
