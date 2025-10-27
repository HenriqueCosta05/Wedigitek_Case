import { useContext } from 'react'
import { UIContext } from '../contexts'

const useUI = () => {
    const uiContext = useContext(UIContext)
    if (!uiContext) {
        throw new Error('useUI must be used within a UIProvider')
    }
    return uiContext
}

export default useUI
