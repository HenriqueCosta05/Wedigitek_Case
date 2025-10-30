import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router'
import { Icon } from '@iconify/react'
import { HeaderComponent, LoaderComponent } from '../../components'
import { useFavorite, useLocale, useUI } from '../../hooks'
import { getRestaurantById } from '../../services'
import type { Restaurant as RestaurantType } from '../../@types'
import styles from './Restaurant.module.css'
import { useTranslation } from 'react-i18next'

const Restaurant = () => {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const { t } = useTranslation('views.restaurant')
    const { getLocale } = useLocale()
    const { isLoading } = useUI()
    const { getFavorites, addFavorite, removeFavorite } = useFavorite()

    const [restaurant, setRestaurant] = useState<RestaurantType | undefined>()
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | undefined>()
    const [isStarred, setIsStarred] = useState(false)
    const [favoriteLoading, setFavoriteLoading] = useState(false)

    const checkIsFavorite = useCallback(() => {
        if (!restaurant) return false
        const favorites = getFavorites()
        return favorites.some(
            (favorite: RestaurantType) => favorite._id === restaurant._id
        )
    }, [getFavorites, restaurant])

    const fetchRestaurant = useCallback(async () => {
        if (!id) {
            setError('Restaurant ID is required')
            setLoading(false)
            return
        }

        try {
            setLoading(true)
            setError(undefined)
            const data = await getRestaurantById(id)
            setRestaurant(data)
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : t('views.restaurant.fetchError')
            )
        } finally {
            setLoading(false)
        }
    }, [id])

    const handleFavoriteToggle = async () => {
        if (!restaurant || favoriteLoading) return

        setFavoriteLoading(true)
        try {
            const currentlyStarred = checkIsFavorite()

            if (currentlyStarred) {
                removeFavorite(restaurant._id)
                setIsStarred(false)
            } else {
                addFavorite(restaurant)
                setIsStarred(true)
            }
        } catch (error) {
            console.error('Error toggling favorite:', error)
            setIsStarred(checkIsFavorite())
        } finally {
            setFavoriteLoading(false)
        }
    }

    const formatAddress = (restaurant: RestaurantType): string => {
        const { addressInfo } = restaurant
        if (!addressInfo) return t('restaurant.noAddress')

        const parts = [
            addressInfo.address,
            addressInfo.city,
            addressInfo.state,
            addressInfo.country,
            addressInfo.postalCode,
        ].filter(Boolean)

        return parts.join(', ') || t('restaurant.noAddress')
    }

    useEffect(() => {
        fetchRestaurant()
    }, [fetchRestaurant])

    useEffect(() => {
        if (restaurant) {
            setIsStarred(checkIsFavorite())
        }
    }, [restaurant, checkIsFavorite])

    if (loading) {
        return (
            <div className={styles.restaurantContainer}>
                <HeaderComponent />
                <div className={styles.loadingContainer}>
                    <div
                        className={styles.loadingSkeleton}
                        style={{ width: '300px', height: '40px' }}
                    />
                </div>
                {isLoading && <LoaderComponent progress={50} />}
            </div>
        )
    }

    if (error) {
        return (
            <div className={styles.restaurantContainer}>
                <HeaderComponent />
                <div className={styles.restaurantContent}>
                    <div className={styles.errorContainer}>
                        <h1 className={styles.errorTitle}>
                            {t('views.restaurant.errorTitle')}
                        </h1>
                        <p className={styles.errorMessage}>{error}</p>
                        <button
                            className={styles.retryButton}
                            onClick={() => navigate(-1)}
                        >
                            {t('restaurant.goBack')}
                        </button>
                    </div>
                </div>
                {isLoading && <LoaderComponent progress={25} />}
            </div>
        )
    }

    if (!restaurant) {
        return (
            <div className={styles.restaurantContainer}>
                <HeaderComponent />
                <div className={styles.restaurantContent}>
                    <div className={styles.errorContainer}>
                        <h1 className={styles.errorTitle}>
                            {t('views.restaurant.notFoundTitle')}
                        </h1>
                        <p className={styles.errorMessage}>
                            {t('views.restaurant.notFound')}
                        </p>
                        <button
                            className={styles.retryButton}
                            onClick={() => navigate('/')}
                        >
                            {t('views.restaurant.backToHome')}
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    const address = formatAddress(restaurant)
    const phoneNumber = restaurant.contacts?.phoneNumber
    const email = restaurant.contacts?.email

    return (
        <div className={styles.restaurantContainer}>
            <HeaderComponent />
            <button className={styles.backButton} onClick={() => navigate('/')}>
                <Icon icon="mdi:arrow-left" className={styles.backIcon} />
                {t('views.restaurant.back')}
            </button>
            <div className={styles.restaurantContent}>
                <section className={styles.heroSection}>
                    <img
                        src={
                            restaurant.cuisines[0]?.image?.url ||
                            'https://cdni.iconscout.com/illustration/premium/thumb/no-information-found-illustration-svg-download-png-8944779.png'
                        }
                        alt={restaurant.name}
                        className={styles.heroImage}
                    />
                    <div className={styles.heroOverlay}>
                        <h1 className={styles.restaurantTitle}>
                            {restaurant.name}
                        </h1>
                        <p className={styles.restaurantSubtitle}>
                            {restaurant.cuisines
                                .map((c) => c.name)
                                .join(', ') || t('views.restaurant.noCuisines')}
                        </p>
                    </div>
                    <button
                        className={styles.favoriteButton}
                        onClick={handleFavoriteToggle}
                        disabled={favoriteLoading}
                        aria-label={
                            isStarred
                                ? 'Remove from favorites'
                                : 'Add to favorites'
                        }
                    >
                        <Icon
                            icon={isStarred ? 'mdi:heart' : 'mdi:heart-outline'}
                            className={styles.favoriteIcon}
                        />
                    </button>
                </section>

                <div className={styles.contentGrid}>
                    <div className={styles.detailsSection}>
                        <h2 className={styles.sectionTitle}>
                            {t('views.restaurant.details')}
                        </h2>
                        <div className={styles.infoGrid}>
                            <div className={styles.infoItem}>
                                <Icon
                                    icon="mdi:clock-outline"
                                    className={styles.infoIcon}
                                />
                                <div className={styles.infoContent}>
                                    <p className={styles.infoLabel}>
                                        {t('views.restaurant.status')}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {restaurant.cuisines.length > 0 && (
                            <div className={styles.cuisinesContainer}>
                                <h3 className={styles.sectionTitle}>
                                    {t('views.restaurant.cuisines')}
                                </h3>
                                <div className={styles.cuisinesList}>
                                    {restaurant.cuisines.map(
                                        (cuisine, index) => (
                                            <span
                                                key={index}
                                                className={styles.cuisineTag}
                                            >
                                                {cuisine.name[
                                                    getLocale() as keyof typeof cuisine.name
                                                ] ||
                                                    Object.values(
                                                        cuisine.name
                                                    )[0]}
                                            </span>
                                        )
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                    <div className={styles.sidebar}>
                        <div className={styles.sidebarCard}>
                            <h3 className={styles.sectionTitle}>
                                {t('views.restaurant.contact')}
                            </h3>
                            <div className={styles.contactList}>
                                {phoneNumber && (
                                    <a
                                        href={`tel:${phoneNumber}`}
                                        className={styles.contactItem}
                                    >
                                        <Icon
                                            icon="mdi:phone"
                                            className={styles.contactIcon}
                                        />
                                        <span className={styles.contactText}>
                                            {phoneNumber}
                                        </span>
                                    </a>
                                )}

                                {email && (
                                    <a
                                        href={`mailto:${email}`}
                                        className={styles.contactItem}
                                    >
                                        <Icon
                                            icon="mdi:email"
                                            className={styles.contactIcon}
                                        />
                                        <span className={styles.contactText}>
                                            {email}
                                        </span>
                                    </a>
                                )}

                                {!phoneNumber && !email && (
                                    <div className={styles.contactItem}>
                                        <Icon
                                            icon="mdi:information"
                                            className={styles.contactIcon}
                                        />
                                        <span className={styles.contactText}>
                                            {t('views.restaurant.noContact')}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className={styles.sidebarCard}>
                            <h3 className={styles.sectionTitle}>
                                {t('views.restaurant.location')}
                            </h3>
                            <div className={styles.locationContent}>
                                <div className={styles.addressText}>
                                    <Icon
                                        icon="mdi:map-marker"
                                        style={{
                                            marginRight: '0.5rem',
                                            verticalAlign: 'middle',
                                        }}
                                    />
                                    {address}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {isLoading && <LoaderComponent progress={75} />}
            </div>
        </div>
    )
}

export default Restaurant
