export interface UIState {
    isSidebarOpen: boolean
    isLoading: boolean
    isModalOpen: boolean
}

export type UIAction =
    | { type: 'TOGGLE_SIDEBAR' }
    | { type: 'SET_LOADING'; payload: boolean }
    | { type: 'TOGGLE_MODAL' }

export interface UIActionCreators {
    toggleSidebar: () => UIAction
    setLoading: (isLoading: boolean) => UIAction
    toggleModal: () => UIAction
}

export type UIContextType = UIState & UIActionCreators
