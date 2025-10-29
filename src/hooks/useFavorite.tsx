import type { Restaurant } from '../@types'

/**
 * Hook customizado para gerenciar restaurantes favoritos. (via localStorage)
 *
 * @returns {Object} - Um objeto contendo a função de filtrar favoritos.
 */
const useFavorite = () => {
    const FAVORITESKEY = 'favorites'

    const getFavorites = () => {
        const favorites = localStorage.getItem(FAVORITESKEY)
        return favorites ? JSON.parse(favorites) : []
    }

    const addFavorite = (restaurant: Restaurant) => {
        const favorites = getFavorites()
        localStorage.setItem(
            FAVORITESKEY,
            JSON.stringify([...favorites, restaurant])
        )
    }

    const removeFavorite = (restaurantId: string) => {
        const favorites = getFavorites()
        localStorage.setItem(
            FAVORITESKEY,
            JSON.stringify(
                favorites.filter(
                    (restaurant: Restaurant) => restaurant._id !== restaurantId
                )
            )
        )
    }

    return { getFavorites, addFavorite, removeFavorite }
}

export default useFavorite
