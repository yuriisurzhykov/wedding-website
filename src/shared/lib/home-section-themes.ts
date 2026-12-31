import type {SectionTheme} from '@shared/ui/Section'

/**
 * Ground of every home section. Wine marks the three moments of the page: the day, the photos, the goodbye.
 * Each section owns its ground, so turning a feature off never repaints the others.
 */
export const HOME_SECTION_THEMES = {
    welcome: 'base',
    schedule: 'dark',
    dressCode: 'base',
    story: 'alt',
    rsvp: 'base',
    gallery: 'dark',
    wishes: 'alt',
    donate: 'base',
    contact: 'dark',
} as const satisfies Record<string, SectionTheme>
