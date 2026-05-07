import { createContext, useState } from "react"

export const favouritesContext = createContext({})

export const FavouritesProvider = ({ children }) => {
  const [favourites, setFavourites] = useState([])

  const addToFavourites = (country) => {
    const isFavourite = favourites.some(
      (favCountry) => favCountry.name.official === country.name.official,
    )

    if (!isFavourite) {
      setFavourites([...favourites, country])
    }
  }

  const removeFromFavourites = (country) => {
    setFavourites(
      favourites.filter(
        (favCountry) => favCountry.name.official !== country.name.official,
      ),
    )
  }

  return (
    <favouritesContext.Provider
      value={{ favourites, addToFavourites, removeFromFavourites }}
    >
      {children}
    </favouritesContext.Provider>
  )
}
