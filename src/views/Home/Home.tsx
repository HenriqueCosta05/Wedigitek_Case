import {
    Cell,
    Column,
    Group,
    Row,
    Table,
    TableBody,
    TableHeader,
} from 'react-aria-components'
import homeStyles from './Home.module.css'
import { useRestaurant } from '../../hooks'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { getRestaurants } from '../../services'

export default function Home() {
    const { restaurants, setRestaurants } = useRestaurant()
    const { t } = useTranslation()

    useEffect(() => {
        const fetchRestaurants = async () => {
            try {
                const response = await getRestaurants()
                setRestaurants(response.docs)
                console.log('Fetched restaurants:', response.docs)
            } catch (error) {
                console.error('Error fetching restaurants:', error)
            }
        }
        fetchRestaurants()
    }, [])

    return (
        <Group className={homeStyles.container}>
            <Table aria-label="Restaurants Table" className={homeStyles.table}>
                <TableHeader>
                    <Column>{t('table.column.name')}</Column>
                </TableHeader>
                <TableBody>
                    {restaurants.map((restaurant) => (
                        <Row
                            key={restaurant._id}
                            className={homeStyles.tableRow}
                        >
                            <Cell className={homeStyles.tableCell}>
                                {restaurant._id}
                            </Cell>
                            <Cell className={homeStyles.tableCell}>
                                {restaurant.name}
                            </Cell>
                            <Cell className={homeStyles.tableCell}>
                                {restaurant.enabled}
                            </Cell>
                        </Row>
                    ))}
                </TableBody>
            </Table>
        </Group>
    )
}
