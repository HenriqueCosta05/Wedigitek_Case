import { useTranslation } from 'react-i18next'
import { useInfiniteScroll } from '../../../hooks/useInfiniteScroll'
import { useIntersectionObserver } from '../../../hooks/useIntersectionObserver'
import { SkeletonLoader } from '../SkeletonLoader/SkeletonLoader'
import styles from './InfiniteScrollList.module.css'

interface InfiniteScrollListProps<T> {
    fetchData: (params: { page: number; pageSize: number }) => Promise<{
        items: T[]
        hasMore: boolean
        total: number
    }>
    renderItem: (item: T) => React.ReactNode
    pageSize?: number
    emptyState?: React.ReactNode
    errorState?: (error: string, retry: () => void) => React.ReactNode
    loadingItemHeight?: string
}

export function InfiniteScrollList<T>({
    fetchData,
    renderItem,
    pageSize = 20,
    emptyState,
    errorState,
    loadingItemHeight = '80px',
}: InfiniteScrollListProps<T>) {
    const { t } = useTranslation('components.infiniteScrollList')
    const { items, loading, hasMore, total, loadMore, refresh } =
        useInfiniteScroll({
            fetchData,
            pageSize,
        })

    const scrollSentinelRef = useIntersectionObserver({
        onIntersect: loadMore,
        threshold: 0.1,
        rootMargin: '100px',
    })

    if (loading.error && items.length === 0) {
        return errorState ? (
            errorState(loading.error, refresh)
        ) : (
            <div className={styles.errorState}>
                <p>{t('error', { error: loading.error })}</p>
                <button onClick={refresh} className={styles.retryButton}>
                    {t('retry')}
                </button>
            </div>
        )
    }

    if (!loading.initial && items.length === 0) {
        return (
            emptyState || (
                <div className={styles.emptyState}>
                    <p>{t('noItems')}</p>
                </div>
            )
        )
    }

    return (
        <div>
            {loading.refreshing && (
                <div className={styles.refreshIndicator}>
                    <div className={styles.refreshSpinner} />
                    {t('refreshing')}
                </div>
            )}

            <div className={styles.itemsContainer}>
                {items.map((item, index) => (
                    <div key={`item-${index}`} className={styles.listItem}>
                        {renderItem(item)}
                    </div>
                ))}
            </div>

            {loading.loadingMore && (
                <div className={styles.loadMoreIndicator}>
                    <SkeletonLoader count={3} height={loadingItemHeight} />
                </div>
            )}

            {hasMore && !loading.loadingMore && (
                <div
                    ref={scrollSentinelRef}
                    className={styles.scrollSentinel}
                />
            )}

            {!hasMore && items.length > 0 && (
                <div className={styles.endIndicator}>
                    {t('noMoreItems', { total })}
                </div>
            )}

            {loading.initial && (
                <SkeletonLoader count={pageSize} height={loadingItemHeight} />
            )}
        </div>
    )
}
