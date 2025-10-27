import { RestaurantProvider, UIProvider } from '.'

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <UIProvider>
            <RestaurantProvider>{children}</RestaurantProvider>
        </UIProvider>
    )
}
