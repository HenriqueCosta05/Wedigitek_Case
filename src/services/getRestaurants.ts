import type { RestaurantsApiResponse } from '../@types'
import { weFoodAPI } from './API'

export const getRestaurants = async (
    page?: number,
    limit?: number
): Promise<RestaurantsApiResponse> => {
    const response = await weFoodAPI.get<RestaurantsApiResponse>(
        `restaurants`,
        {
            params: {
                offset: page,
                limit: limit,
            },
        }
    )
    return response.data
}
