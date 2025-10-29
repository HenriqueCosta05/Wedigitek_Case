import { useLocale, useUI } from '../../../hooks'
import { useEffect } from 'react'
import sidebarStyles from './Sidebar.module.css'
import { Icon } from '@iconify/react'
import { useTranslation } from 'react-i18next'

const Sidebar = () => {
    const { isSidebarOpen, toggleSidebar } = useUI()
    const { getLocale, setLocale } = useLocale()
    const { t } = useTranslation('components.sidebar')

    const locale = getLocale()

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isSidebarOpen) {
                toggleSidebar()
            }
        }

        if (isSidebarOpen) {
            document.addEventListener('keydown', handleEscape)
            document.body.style.overflow = 'hidden'
        }

        return () => {
            document.removeEventListener('keydown', handleEscape)
            document.body.style.overflow = 'unset'
        }
    }, [isSidebarOpen, toggleSidebar])

    if (!isSidebarOpen) return

    return (
        <>
            <div
                className={`${sidebarStyles.overlay} ${isSidebarOpen ? sidebarStyles.visible : ''}`}
                onClick={toggleSidebar}
                aria-hidden="true"
            />

            <aside
                className={`${sidebarStyles.sidebar} ${isSidebarOpen ? sidebarStyles.open : ''}`}
                aria-hidden={!isSidebarOpen}
                role="navigation"
                aria-label="Main navigation"
            >
                <button
                    className={sidebarStyles.closeButton}
                    onClick={toggleSidebar}
                    aria-label="Close sidebar"
                >
                    <Icon
                        icon="mdi:close"
                        width="24"
                        height="24"
                        aria-hidden="true"
                    />
                </button>

                <div className={sidebarStyles.sidebarHeader}>
                    <h2>{t('components.sidebar.title')}</h2>
                </div>

                <nav>
                    <ul className={sidebarStyles.menuList}>
                        <li
                            className={`${sidebarStyles.menuItem} ${sidebarStyles.active}`}
                        >
                            <span>{t('components.sidebar.home')}</span>
                        </li>
                        <li className={sidebarStyles.menuItem}>
                            <span>{t('components.sidebar.profile')}</span>
                        </li>
                        <li className={sidebarStyles.menuItem}>
                            <span>{t('components.sidebar.settings')}</span>
                        </li>
                        <li className={sidebarStyles.menuItem}>
                            <span>{t('components.sidebar.logout')}</span>
                        </li>
                        <li className={sidebarStyles.menuItem}>
                            <select
                                aria-label={t(
                                    'components.sidebar.arialabels.selectLanguage'
                                )}
                                value={locale}
                                className={sidebarStyles.languageSelect}
                                onChange={(e) => setLocale(e.target.value)}
                            >
                                <option value="pt-BR">Português</option>
                                <option value="en-US">English</option>
                                <option value="es-ES">Español</option>
                            </select>
                        </li>
                    </ul>
                </nav>
            </aside>
        </>
    )
}

export default Sidebar
