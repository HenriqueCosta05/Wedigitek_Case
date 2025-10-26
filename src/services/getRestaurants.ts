import type { RestaurantsApiResponse } from '../@types'
import { weFoodAPI } from './API'

export const getRestaurants = async (): Promise<RestaurantsApiResponse> => {
    const response = await weFoodAPI.get<RestaurantsApiResponse>(`restaurants`)
    return response.data
}
