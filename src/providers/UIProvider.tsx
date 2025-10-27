import { useCallback, useMemo, useReducer } from 'react'
import type { UIAction, UIState } from '../@types'
import { UIContext } from '../contexts'

const initialUIState: UIState = {
    isSidebarOpen: false,
    isLoading: false,
    isModalOpen: false,
}
export const uiReducer = (state: UIState, action: UIAction): UIState => {
    switch (action.type) {
        case 'TOGGLE_SIDEBAR': {
            return { ...state, isSidebarOpen: !state.isSidebarOpen }
        }
        case 'SET_LOADING': {
            return { ...state, isLoading: action.payload }
        }
        case 'TOGGLE_MODAL': {
            return { ...state, isModalOpen: !state.isModalOpen }
        }
        default: {
            return state
        }
    }
}

export const UIProvider = ({ children }: { children: React.ReactNode }) => {
    const [state, dispatch] = useReducer(uiReducer, initialUIState)

    const toggleSidebar = useCallback((): UIAction => {
        const action: UIAction = { type: 'TOGGLE_SIDEBAR' }
        dispatch(action)
        return action
    }, [])

    const setLoading = useCallback((isLoading: boolean): UIAction => {
        const action: UIAction = { type: 'SET_LOADING', payload: isLoading }
        dispatch(action)
        return action
    }, [])

    const toggleModal = useCallback((): UIAction => {
        const action: UIAction = { type: 'TOGGLE_MODAL' }
        dispatch(action)
        return action
    }, [])

    const contextValue = useMemo(
        () => ({
            ...state,
            toggleSidebar,
            setLoading,
            toggleModal,
        }),
        [state, toggleSidebar, setLoading, toggleModal]
    )

    return (
        <UIContext.Provider value={contextValue}>{children}</UIContext.Provider>
    )
}
