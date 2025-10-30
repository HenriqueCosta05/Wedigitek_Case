import { Button, Group, Header, Input } from 'react-aria-components'
import { Icon } from '@iconify/react'
import headerStyles from './Header.module.css'
import { useTranslation } from 'react-i18next'
import { useUI } from '../../../hooks'

const HeaderComponent = () => {
    const { t } = useTranslation('components.header')
    const { toggleSidebar } = useUI()

    return (
        <Header
            className={headerStyles.header}
            role="banner"
            aria-label={t('ariaLabel.wrapper')}
        >
            <h2 className={headerStyles.header__title}>
                {t('components.header.title')}
            </h2>
            <p className={headerStyles.header__description}>
                {t('components.header.subtitle')}
            </p>
            <Group
                aria-label={t('components.header.ariaLabel.searchInput')}
                className={headerStyles.header__searchbar_group}
            >
                <Group className={headerStyles.header__searchbar}>
                    <Icon
                        className={headerStyles.header__searchbar_icon}
                        icon="mdi:magnify"
                        width="36"
                        height="36"
                        aria-hidden="true"
                    />
                    <Input
                        className={headerStyles.header__searchbar_input}
                        placeholder={t('components.header.placeholder')}
                        aria-placeholder={t('components.header.placeholder')}
                    />
                </Group>
                <Button
                    className={headerStyles.header__toggle}
                    aria-label={t(
                        'components.header.ariaLabel.menuToggleLabel'
                    )}
                    onClick={toggleSidebar}
                >
                    <Icon
                        icon="mdi:menu"
                        width="32"
                        height="32"
                        aria-label={t('menuToggle')}
                    />
                </Button>
            </Group>
        </Header>
    )
}

export default HeaderComponent
