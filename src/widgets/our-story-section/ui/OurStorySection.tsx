import {getLocale, getTranslations} from "next-intl/server";

import {MdxByLocale, Section, SectionColumns, type SectionTheme} from "@shared/ui";
import {formatStoryWeddingLine} from "@shared/lib/wedding-calendar";

type Props = Readonly<{
    theme?: SectionTheme;
}>;

export async function OurStorySection({theme = "alt"}: Props = {}) {
    const locale = await getLocale();
    const t = await getTranslations("story");
    const weddingDateLabel = formatStoryWeddingLine(locale);

    return (
        <Section id="story" theme={theme}>
            <SectionColumns title={t("title")} subtitle={t("subtitle")}>
                <div className="max-w-3xl font-display text-statement font-light leading-snug text-text-primary [&_p:not(:first-child)]:mt-6 [&_strong]:font-normal">
                    <MdxByLocale part="story" locale={locale}/>
                    <p>{t("vowsLead", {date: weddingDateLabel})}</p>
                </div>
            </SectionColumns>
        </Section>
    );
}
