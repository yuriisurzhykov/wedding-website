import {cn} from '@shared/lib/cn'
import {getScheduleIcon} from '@shared/ui/icons/schedule'
import {
    type ScheduleIconRender,
    type ScheduleItem,
    formatScheduleClock,
} from '@shared/lib/wedding-calendar'

type Props = Readonly<{
    items: ScheduleItem[]
    locale: string
    /** Resolved label for the emphasis row badge (server applies DB copy or `messages` fallback). */
    emphasisBadgeLabel: string
}>

/** The day as a list of large hours. The main moment stands on its own light card. */
export function ScheduleTimeline({items, locale, emphasisBadgeLabel}: Props) {
    return (
        <ol>
            {items.map((item) => (
                <li
                    key={item.id}
                    className={cn(
                        'grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 py-8 sm:grid-cols-[11rem_1fr_auto]',
                        item.emphasis
                            ? 'my-2 -mx-4 rounded-lg bg-primary px-4 text-text-on-primary sm:-mx-8 sm:px-8'
                            : 'border-b border-border last:border-b-0',
                    )}
                >
                    <span className="font-display text-[2.5rem] font-light leading-none whitespace-nowrap">
                        {formatScheduleClock(locale, item.hour, item.minute)}
                    </span>
                    <div className="col-span-2 row-start-2 min-w-0 sm:col-span-1 sm:col-start-2 sm:row-start-1">
                        <h3 className="font-display text-xl leading-tight">{item.title}</h3>
                        <p className="mt-1 text-body opacity-80">{item.desc}</p>
                        {item.emphasis ? (
                            <p className="mt-3 text-small font-medium">{emphasisBadgeLabel}</p>
                        ) : null}
                        {item.location && item.locationUrl ? (
                            <a
                                href={item.locationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-3 inline-block text-small underline underline-offset-4 hover:opacity-80"
                            >
                                {item.location}
                            </a>
                        ) : null}
                    </div>
                    <span
                        className={cn(
                            'col-start-2 row-start-1 sm:col-start-3',
                            item.emphasis ? 'text-text-on-primary [--color-primary:var(--color-text-on-primary)]' : 'text-primary',
                        )}
                    >
                        <ScheduleIconSlot icon={item.icon}/>
                    </span>
                </li>
            ))}
        </ol>
    )
}

function ScheduleIconSlot({icon}: Readonly<{icon: ScheduleIconRender}>) {
    if (icon.kind === 'preset') {
        const Icon = getScheduleIcon(icon.iconId)
        return (
            <span className="inline-flex h-8 w-8 items-center justify-center" aria-hidden>
                <Icon className="h-8 w-8" aria-hidden/>
            </span>
        )
    }
    if (icon.kind === 'url') {
        const decorative = icon.alt === ''
        return (
            // Admin-provided SVG URL; size is fixed — next/image remote patterns would not cover arbitrary hosts.
            // eslint-disable-next-line @next/next/no-img-element -- external schedule icon URL from DB
            <img
                src={icon.href}
                alt={icon.alt}
                aria-hidden={decorative ? true : undefined}
                className="h-8 w-8 object-contain"
                loading="lazy"
                decoding="async"
            />
        )
    }
    // icon.kind === 'inline' — sanitized SVG from DB; brand tint via `.schedule-custom-svg` → `--color-primary` (globals.css).
    return (
        <span
            className="schedule-custom-svg inline-flex h-8 w-8 items-center justify-center [&>svg]:block [&>svg]:h-full [&>svg]:w-full [&>svg]:max-h-8 [&>svg]:max-w-8"
            aria-hidden
            dangerouslySetInnerHTML={{__html: icon.svgHtml}}
        />
    )
}
