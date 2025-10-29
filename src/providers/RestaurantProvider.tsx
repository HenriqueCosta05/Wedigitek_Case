import { useCallback, useMemo, useReducer } from 'react'
import type { RestaurantAction, RestaurantState } from '../@types'
import RestaurantContext from '../contexts/RestaurantContext'

const initialRestaurantState: RestaurantState = {
    restaurants: [],
    currentRestaurantId: undefined,
    currentPage: 1,
    totalPages: 1,
    hasMore: true,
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
        case 'SET_HAS_MORE': {
            return { ...state, hasMore: action.payload }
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
        (
            restaurants:
                | RestaurantState['restaurants']
                | ((
                      prev: RestaurantState['restaurants']
                  ) => RestaurantState['restaurants'])
        ) => {
            dispatch({
                type: 'SET_RESTAURANTS',
                payload:
                    typeof restaurants === 'function'
                        ? restaurants(state.restaurants)
                        : restaurants,
            })
        },
        [state.restaurants]
    )

    const setCurrentRestaurantId = useCallback((id: string | undefined) => {
        dispatch({ type: 'SET_CURRENT_RESTAURANT_ID', payload: id })
    }, [])

    const setCurrentPage = useCallback(
        (page: number | ((prev: number) => number)) => {
            dispatch({
                type: 'SET_CURRENT_PAGE',
                payload:
                    typeof page === 'function'
                        ? (page as (prev: number) => number)(state.currentPage)
                        : page,
            })
        },
        [state.currentPage]
    )

    const setTotalPages = useCallback(
        (total: number | ((prev: number) => number)) => {
            dispatch({
                type: 'SET_TOTAL_PAGES',
                payload:
                    typeof total === 'function'
                        ? total(state.totalPages)
                        : total,
            })
        },
        [state.totalPages]
    )

    const setHasMore = useCallback(
        (hasMore: boolean | ((prev: boolean) => boolean)) => {
            dispatch({
                type: 'SET_HAS_MORE',
                payload:
                    typeof hasMore === 'function'
                        ? hasMore(state.hasMore)
                        : hasMore,
            })
        },
        [state.hasMore]
    )

    const contextValue = useMemo(
        () => ({
            ...state,
            setRestaurants,
            setCurrentRestaurantId,
            setCurrentPage,
            setTotalPages,
            setHasMore,
        }),
        [
            state,
            setRestaurants,
            setCurrentRestaurantId,
            setCurrentPage,
            setTotalPages,
            setHasMore,
        ]
    )

    return (
        <RestaurantContext.Provider value={contextValue}>
            {children}
        </RestaurantContext.Provider>
    )
}
