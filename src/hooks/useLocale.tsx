/* eslint-disable unicorn/consistent-function-scoping */
import i18n from '../i18n/i18n'

export const useLocale = () => {
    const getLocale = () => {
        const storedLocale = localStorage.getItem('i18nextLng')
        if (storedLocale) {
            i18n.changeLanguage(storedLocale)
            return storedLocale
        }
        return i18n.language || 'pt-BR'
    }

    const setLocale = (newLocale: string) => {
        i18n.changeLanguage(newLocale)
        localStorage.setItem('i18nextLng', newLocale)
        globalThis.location.reload()
    }
    return { getLocale, setLocale }
}

export default useLocale
