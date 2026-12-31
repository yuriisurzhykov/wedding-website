import {cn} from '@shared/lib/cn'

/** Large heading of a section with an optional line under it. Centered unless `centered` is off. */
export function SectionHeader({
                                  title,
                                  subtitle,
                                  centered = true,
                                  className,
                              }: {
    title: string
    subtitle?: string
    centered?: boolean
    className?: string
}) {
    return (
        <div className={cn('mb-12 sm:mb-16', centered && 'text-center', className)}>
            <h2 className="font-display text-section font-light leading-[.95] tracking-tight text-text-primary text-balance">
                {title}
            </h2>
            {subtitle && (
                <p
                    className={cn(
                        'mt-5 max-w-md text-body text-text-secondary text-balance',
                        centered && 'mx-auto',
                    )}
                >
                    {subtitle}
                </p>
            )}
        </div>
    )
}
