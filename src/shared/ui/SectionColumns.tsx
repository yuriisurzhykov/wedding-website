import type {ReactNode} from 'react'

import {SectionHeader} from './SectionHeader'

type Props = Readonly<{
    title: string
    subtitle?: string
    children: ReactNode
}>

/**
 * Heading on the left, content on the right. The heading stays in view while a long list scrolls.
 * On narrow screens the two stand one under another.
 */
export function SectionColumns({title, subtitle, children}: Props) {
    return (
        <div className="grid lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div className="min-w-0">
                <SectionHeader
                    title={title}
                    subtitle={subtitle}
                    centered={false}
                    className="lg:sticky lg:top-28"
                />
            </div>
            <div className="min-w-0">{children}</div>
        </div>
    )
}
