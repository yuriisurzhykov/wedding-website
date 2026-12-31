import {SectionColumns} from '@shared/ui'

import type {ContactSectionBodyProps} from '../model/types'

import {ContactMethodRow} from './ContactMethodRow'

/**
 * Inner layout: heading and the contact list. No `Section` wrapper — use from `ContactSection` or tests with mock copy.
 */
export function ContactSectionBody(
    {
        title,
        subtitle,
        phone,
        email,
    }: ContactSectionBodyProps
) {
    return (
        <SectionColumns title={title} subtitle={subtitle}>
            <ul className="flex flex-col gap-10">
                <ContactMethodRow {...phone} />
                <ContactMethodRow {...email} />
            </ul>
        </SectionColumns>
    )
}
