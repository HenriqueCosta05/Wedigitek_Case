import { ProgressBar } from 'react-aria-components'
import loaderStyles from './Loader.module.css'

interface LoaderProps {
    progress: number
    label?: string
}

const Loader = ({ progress, label = 'Loading...' }: LoaderProps) => {
    return (
        <div className={loaderStyles.loader} role="presentation">
            <div className={loaderStyles.modalContent}>
                <ProgressBar
                    value={progress}
                    maxValue={100}
                    aria-label={label}
                    className={loaderStyles.progressBar}
                >
                    {({ percentage, labelProps, barProps }) => (
                        <>
                            <span
                                {...labelProps}
                                className={loaderStyles.progressText}
                            >
                                {label}
                            </span>
                            <div className={loaderStyles.progressBarTrack}>
                                <div
                                    {...barProps}
                                    className={loaderStyles.progressBarFill}
                                    style={{ width: `${percentage}%` }}
                                />
                            </div>
                            <span className={loaderStyles.progressText}>
                                {Math.round(percentage)}%
                            </span>
                        </>
                    )}
                </ProgressBar>
            </div>
        </div>
    )
}

export default Loader
