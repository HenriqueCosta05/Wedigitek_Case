import { createContext } from 'react'
import type { RestaurantContextType } from '../@types'

const RestaurantContext = createContext<RestaurantContextType | undefined>(
    undefined
)

export default RestaurantContext
