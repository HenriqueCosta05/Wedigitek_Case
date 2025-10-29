import { Group } from 'react-aria-components'
import { useEffect, useState, useCallback } from 'react'
import cardStyles from './Card.module.css'
import { Icon } from '@iconify/react'
import { useFavorite } from '../../../hooks'
import { getRestaurantById } from '../../../services'
import type { Restaurant } from '../../../@types'
import { useTranslation } from 'react-i18next'

interface CardProps {
    id: string
    title: string
    description: string
    imageUrl?: string
    cuisine?: string
    location?: string
    isOpen?: boolean
    className?: string
    onClick?: () => void
}

export const Card = ({
    id,
    title,
    description,
    imageUrl,
    cuisine,
    location,
    onClick,
}: CardProps) => {
    const { t } = useTranslation('components.card')

    const [isStarred, setIsStarred] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const { getFavorites, addFavorite, removeFavorite } = useFavorite()

    const checkIsFavorite = useCallback(() => {
        const favorites = getFavorites()
        return favorites.some((favorite: Restaurant) => favorite._id === id)
    }, [getFavorites, id])

    const handleStarClick = async (e: React.MouseEvent) => {
        e.stopPropagation()

        if (isLoading) return

        setIsLoading(true)

        try {
            const currentlyStarred = checkIsFavorite()

            if (currentlyStarred) {
                removeFavorite(id)
                setIsStarred(false)
            } else {
                const restaurantData = await getRestaurantById(id)
                if (restaurantData) {
                    addFavorite(restaurantData)
                    setIsStarred(true)
                }
            }
        } catch (error) {
            console.error('Error toggling favorite:', error)
            setIsStarred(checkIsFavorite())
        } finally {
            setIsLoading(false)
        }
    }

    const handleCardClick = () => {
        if (onClick) {
            onClick()
        }
    }

    useEffect(() => {
        setIsStarred(checkIsFavorite())
    }, [checkIsFavorite])

    useEffect(() => {
        const handleFavoriteChange = () => {
            setIsStarred(checkIsFavorite())
        }

        globalThis.addEventListener('favoriteChanged', handleFavoriteChange)

        return () => {
            globalThis.removeEventListener(
                'favoriteChanged',
                handleFavoriteChange
            )
        }
    }, [checkIsFavorite])

    return (
        <Group
            className={cardStyles.card}
            onClick={handleCardClick}
            key={title}
        >
            <div className={cardStyles.card__image_container}>
                <img
                    src={
                        imageUrl ||
                        'https://cdni.iconscout.com/illustration/premium/thumb/no-information-found-illustration-svg-download-png-8944779.png'
                    }
                    alt={title}
                    className={cardStyles.card__image}
                />

                <button
                    className={`${cardStyles.card__favorite_button} ${isLoading ? cardStyles.loading : ''}`}
                    onClick={handleStarClick}
                    aria-pressed={isStarred}
                    aria-label={
                        isStarred
                            ? t('components.card.isFavorite')
                            : t('components.card.notFavorite')
                    }
                    disabled={isLoading}
                >
                    <Icon
                        icon={isStarred ? 'mdi:heart' : 'mdi:heart-outline'}
                        className={`${cardStyles.card__favorite_icon} ${isStarred ? cardStyles.is_favorite : ''}`}
                    />
                </button>
            </div>

            <div className={cardStyles.card__content}>
                <div className={cardStyles.card__header}>
                    <div className={cardStyles.card__header_info}>
                        <h3 className={cardStyles.card__name}>{title}</h3>
                        <p className={cardStyles.card__cuisine}>
                            {cuisine || description}
                        </p>
                    </div>
                </div>

                <div className={cardStyles.card__meta}>
                    {location && (
                        <div className={cardStyles.card__meta_item}>
                            <Icon
                                icon="mdi:map-marker"
                                className={cardStyles.card__meta_icon}
                            />
                            <span>{location}</span>
                        </div>
                    )}
                </div>
            </div>
        </Group>
    )
}
