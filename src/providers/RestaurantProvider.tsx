import { useCallback, useMemo, useReducer } from 'react'
import type { RestaurantAction, RestaurantState } from '../@types'
import RestaurantContext from '../contexts/RestaurantContext'

const initialRestaurantState: RestaurantState = {
    restaurants: [],
    currentRestaurantId: undefined,
    currentPage: 1,
    totalPages: 1,
}

export const reducer = (
    state: RestaurantState,
    action: RestaurantAction
): RestaurantState => {
    switch (action.type) {
        case 'SET_RESTAURANTS': {
            return { ...state, restaurants: action.payload }
        }
        case 'SET_CURRENT_RESTAURANT_ID': {
            return { ...state, currentRestaurantId: action.payload }
        }
        case 'SET_CURRENT_PAGE': {
            return { ...state, currentPage: action.payload }
        }
        case 'SET_TOTAL_PAGES': {
            return { ...state, totalPages: action.payload }
        }
        default: {
            return state
        }
    }
}

export const RestaurantProvider = ({
    children,
}: {
    children: React.ReactNode
}) => {
    const [state, dispatch] = useReducer(reducer, initialRestaurantState)

    const setRestaurants = useCallback(
        (restaurants: RestaurantState['restaurants']) => {
            dispatch({ type: 'SET_RESTAURANTS', payload: restaurants })
        },
        []
    )

    const setCurrentRestaurantId = useCallback((id: string | undefined) => {
        dispatch({ type: 'SET_CURRENT_RESTAURANT_ID', payload: id })
    }, [])

    const setCurrentPage = useCallback((page: number) => {
        dispatch({ type: 'SET_CURRENT_PAGE', payload: page })
    }, [])

    const setTotalPages = useCallback((total: number) => {
        dispatch({ type: 'SET_TOTAL_PAGES', payload: total })
    }, [])

    const contextValue = useMemo(
        () => ({
            ...state,
            setRestaurants,
            setCurrentRestaurantId,
            setCurrentPage,
            setTotalPages,
        }),
        [
            state,
            setRestaurants,
            setCurrentRestaurantId,
            setCurrentPage,
            setTotalPages,
        ]
    )

    return (
        <RestaurantContext.Provider value={contextValue}>
            {children}
        </RestaurantContext.Provider>
    )
}
