import type { Restaurant } from '../@types'
import { weFoodAPI } from './API'

export const getRestaurantById = async (
    id: string
): Promise<Restaurant | undefined> => {
    try {
        const response = await weFoodAPI.get<Restaurant>(`restaurants/${id}`)
        return response.data
    } catch (error) {
        console.error(
            `getRestaurantById: Error fetching restaurant with id ${id}:`,
            error
        )
        return undefined
    }
}
