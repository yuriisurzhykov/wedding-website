import {getResolvedGuestSchedule} from '@features/wedding-schedule'
import {
    FeatureGate,
    GalleryHomeGate,
    SectionFeaturePreview,
} from '@features/site-settings/client'
import {getSiteSettingsCached} from '@features/site-settings'
import {HOME_SECTION_THEMES} from '@shared/lib/home-section-themes'
import {ContactSection} from '@widgets/contact-section'
import {DonateSection} from '@widgets/donate-section'
import {DressCodeSection} from '@widgets/dresscode-section'
import {GallerySection} from '@widgets/gallery-section'
import {HeroSection} from '@widgets/hero-section'
import {OurStorySection} from '@widgets/our-story-section'
import {RsvpSection, RsvpSectionGate} from '@widgets/rsvp-section'
import {ScheduleSection} from '@widgets/schedule-section'
import {WelcomeSection} from '@widgets/welcome-section'
import {WishesSection} from '@widgets/wishes-section'
import {getLocale} from 'next-intl/server'

export default async function Home() {
    const locale = await getLocale()
    const [siteSettings, resolvedSchedule] = await Promise.all([
        getSiteSettingsCached(),
        getResolvedGuestSchedule(locale),
    ])
    const showScheduleSection = siteSettings.capabilities.scheduleSection !== 'hidden'
    const showRsvpSection = siteSettings.capabilities.rsvp !== 'hidden'
    const showGallerySection = siteSettings.capabilities.galleryBrowse !== 'hidden'
    const showWishesSection = siteSettings.capabilities.wishSubmit !== 'hidden'

    const scheduleHeaders = resolvedSchedule.sectionHeaders
    const scheduleItems = showScheduleSection ? resolvedSchedule.items : []

    const showOurStory = siteSettings.capabilities.ourStory !== 'hidden'

    return (
        <>
            <HeroSection/>
            <WelcomeSection theme={HOME_SECTION_THEMES.welcome}/>
            {showScheduleSection ? (
                <FeatureGate
                    capability="scheduleSection"
                    preview={
                        <SectionFeaturePreview
                            sectionId="schedule"
                            theme={HOME_SECTION_THEMES.schedule}
                            messageNamespace="schedule"
                        />
                    }
                >
                    <ScheduleSection
                        items={scheduleItems}
                        theme={HOME_SECTION_THEMES.schedule}
                        headerTitle={scheduleHeaders.title}
                        headerSubtitle={scheduleHeaders.subtitle}
                        emphasisBadgeText={scheduleHeaders.emphasisBadge}
                    />
                </FeatureGate>
            ) : null}
            <DressCodeSection theme={HOME_SECTION_THEMES.dressCode}/>
            {showOurStory ? (
                <FeatureGate
                    capability="ourStory"
                    preview={
                        <SectionFeaturePreview
                            sectionId="story"
                            theme={HOME_SECTION_THEMES.story}
                            messageNamespace="story"
                        />
                    }
                >
                    <OurStorySection theme={HOME_SECTION_THEMES.story}/>
                </FeatureGate>
            ) : null}
            {showRsvpSection ? (
                <FeatureGate
                    capability="rsvp"
                    preview={
                        <SectionFeaturePreview
                            sectionId="rsvp"
                            theme={HOME_SECTION_THEMES.rsvp}
                            messageNamespace="rsvp"
                        />
                    }
                >
                    <RsvpSectionGate>
                        <RsvpSection theme={HOME_SECTION_THEMES.rsvp}/>
                    </RsvpSectionGate>
                </FeatureGate>
            ) : null}
            {showGallerySection ? (
                <GalleryHomeGate theme={HOME_SECTION_THEMES.gallery}>
                    <GallerySection
                        presentation="preview"
                        theme={HOME_SECTION_THEMES.gallery}
                    />
                </GalleryHomeGate>
            ) : null}
            {showWishesSection ? (
                <FeatureGate
                    capability="wishSubmit"
                    preview={
                        <SectionFeaturePreview
                            sectionId="wishes"
                            theme={HOME_SECTION_THEMES.wishes}
                            messageNamespace="wishes"
                        />
                    }
                >
                    <WishesSection
                        presentation="preview"
                        theme={HOME_SECTION_THEMES.wishes}
                    />
                </FeatureGate>
            ) : null}
            <DonateSection theme={HOME_SECTION_THEMES.donate}/>
            <ContactSection theme={HOME_SECTION_THEMES.contact}/>
        </>
    )
}
