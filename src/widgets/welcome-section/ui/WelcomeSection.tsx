import {getLocale, getTranslations} from "next-intl/server";

import {MdxByLocale, Section, SectionColumns, type SectionTheme} from "@shared/ui";

type Props = Readonly<{
    theme?: SectionTheme;
}>;

export async function WelcomeSection({theme = "base"}: Props = {}) {
    const locale = await getLocale();
    const t = await getTranslations("welcome");

    return (
        <Section id="welcome" theme={theme}>
            <SectionColumns title={t("title")}>
                <div className="max-w-3xl font-display text-statement font-light leading-snug text-text-primary [&_p:not(:first-child)]:mt-6 [&_strong]:font-normal">
                    <MdxByLocale part="welcome" locale={locale}/>
                </div>
            </SectionColumns>
        </Section>
    );
}
