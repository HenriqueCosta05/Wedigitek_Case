import { createContext } from 'react'
import type { UIContextType } from '../@types'

export const UIContext = createContext<UIContextType | undefined>(undefined)

export default UIContext
