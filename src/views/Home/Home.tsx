import { HeaderComponent, LoaderComponent, Sidebar } from '../../components'
import { useCallback, useMemo } from 'react'
import { getRestaurants } from '../../services'
import { useUI } from '../../hooks'
import { Card } from '../../components/ui/Card/Card'
import { InfiniteScrollList } from '../../components/ui/InfiniteScrolList/InfiniteScrollList'
import styles from './Home.module.css'
import type { Restaurant } from '../../@types'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'

const Home = () => {
    const { isLoading } = useUI()
    const { t } = useTranslation('components.card')
    const navigate = useNavigate()

    const fetchRestaurants = useCallback(async ({ page }: { page: number }) => {
        try {
            const response = await getRestaurants(page)

            const items = response.docs.filter((restaurant) => {
                return restaurant.enabled
            }) as Restaurant[]
            const hasMore =
                response.hasNextPage || page < (response.totalPages || 1)
            const total = response.totalDocs

            return {
                items,
                hasMore,
                total,
            }
        } catch (error) {
            console.error('Home: Error fetching restaurants:', error)
            throw error
        }
    }, [])

    const renderRestaurant = useCallback((restaurant: Restaurant) => {
        return (
            <Card
                id={restaurant._id}
                key={restaurant._id}
                title={restaurant.name}
                description={
                    restaurant.contacts?.phoneNumber ||
                    t('components.card.noDescription')
                }
                imageUrl={restaurant.cuisines[0]?.image.url}
                location={formatAddress(restaurant)}
                onClick={() => navigate(`/restaurant/${restaurant._id}`)}
            />
        )
    }, [])

    const emptyState = useMemo(
        () => (
            <div className={styles.emptyState}>
                <h3>No restaurants found</h3>
                <p>Try again later</p>
            </div>
        ),
        []
    )

    const errorState = useCallback(
        (error: string, retry: () => void) => (
            <div className={styles.errorState}>
                <h3>Something went wrong</h3>
                <p>{error}</p>
                <button onClick={retry} className={styles.retryButton}>
                    Try Again
                </button>
            </div>
        ),
        []
    )

    return (
        <div className={styles.homeContainer}>
            <HeaderComponent />
            <>
                <Sidebar />
                <main className={styles.mainContent}>
                    <InfiniteScrollList
                        fetchData={fetchRestaurants}
                        renderItem={renderRestaurant}
                        pageSize={20}
                        emptyState={emptyState}
                        errorState={errorState}
                        loadingItemHeight="120px"
                    />
                </main>
            </>
            {isLoading && <LoaderComponent progress={75} />}
        </div>
    )
}

const formatAddress = (restaurant: Restaurant): string => {
    const { addressInfo } = restaurant
    if (!addressInfo) return ''

    const parts = [addressInfo.country, addressInfo.city].filter(Boolean)
    return parts.join(', ')
}

export default Home
