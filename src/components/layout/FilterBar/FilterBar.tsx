import { Button, Group, Label } from 'react-aria-components'
import { useFilter, useRestaurant } from '../../../hooks'
import filterbarStyles from './FilterBar.module.css'
import { useTranslation } from 'react-i18next'
import type { FilterType } from '../../../hooks/useFilter'

const FilterBar = () => {
    const { t } = useTranslation('components.filterBar')
    const { filterOptions, applyFilter } = useFilter()
    const { restaurants } = useRestaurant()

    return (
        <Group
            className={filterbarStyles.filterbar}
            aria-label="Filter Options"
        >
            <Label className={filterbarStyles.filterbar__label}>
                {t('components.filterBar.filterBy')}
            </Label>
            {filterOptions.map((option) => (
                <Button
                    key={option.value}
                    className={filterbarStyles.filterbar__button}
                    data-value={option.value}
                    onClick={() =>
                        applyFilter(restaurants, option.value as FilterType)
                    }
                >
                    {option.label}
                </Button>
            ))}
        </Group>
    )
}

export default FilterBar
