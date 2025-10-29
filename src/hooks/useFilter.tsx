import { useTranslation } from 'react-i18next'
import type { Restaurant } from '../@types'
import useFavorite from './useFavorite'
import { useLocale, useRestaurant } from '.'

export type FilterType =
    | 'subscribedToWeFood'
    | 'location'
    | 'cuisine'
    | 'favorites'

/**
 * Hook customizado para filtrar restaurantes com base em diferentes critérios.
 *
 * @returns {Object} - Um objeto contendo a função de aplicar filtro.
 */
export const useFilter = () => {
    const { getFavorites } = useFavorite()
    const { t } = useTranslation('components.filterBar')
    const { getLocale } = useLocale()
    const locale = getLocale()
    const { setRestaurants, restaurants } = useRestaurant()

    const filterOptions = [
        {
            label: t('components.filterBar.filters.cuisine'),
            value: 'cuisine',
        },
        {
            label: t('components.filterBar.filters.location'),
            value: 'location',
        },
        {
            label: t('components.filterBar.filters.subscribed'),
            value: 'subscribedToWeFood',
        },
        {
            label: t('components.filterBar.filters.favorites'),
            value: 'favorites',
        },
    ]

    const applyFilter = (filterType: FilterType) => {
        switch (filterType) {
            case 'subscribedToWeFood': {
                return setRestaurants(
                    restaurants.filter(
                        (restaurant) => restaurant.subscriptions?.wefood
                    )
                )
            }
            case 'location': {
                return setRestaurants(
                    restaurants.filter(
                        (restaurant) => restaurant.languageCode === locale
                    )
                )
            }
            case 'cuisine': {
                return setRestaurants((prev) =>
                    prev.filter(
                        (restaurant) =>
                            restaurant.cuisines &&
                            restaurant.cuisines.length > 0
                    )
                )
            }
            case 'favorites': {
                const favoriteIds = new Set(
                    getFavorites().map((favorite: Restaurant) => favorite._id)
                )
                return setRestaurants((prev) =>
                    prev.filter((restaurant) => favoriteIds.has(restaurant._id))
                )
            }
        }
    }

    return { applyFilter, filterOptions }
}

export default useFilter
