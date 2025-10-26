import { useContext } from 'react'
import RestaurantContext from '../contexts/RestaurantContext'

const useRestaurant = () => {
    const restaurantContext = useContext(RestaurantContext)
    if (!restaurantContext) {
        throw new Error(
            'useRestaurant must be used within a RestaurantProvider'
        )
    }
    return restaurantContext
}

export default useRestaurant
