import {useTranslations} from "next-intl";

import {Section, SectionHeader, type SectionTheme} from "@shared/ui";
import {PALETTE} from "@entities/dresscode";

type Props = Readonly<{
    theme?: SectionTheme;
}>;

type Color = (typeof PALETTE)[number];

/** Welcome colours hang as tall lengths of cloth; the ones to avoid stand below, small and crossed out. */
export function DressCodeSection({theme = "base"}: Props = {}) {
    const t = useTranslations("dresscode");
    const welcome = PALETTE.filter((color) => color.allowed);
    const avoided = PALETTE.filter((color) => !color.allowed);

    return (
        <Section id="dresscode" theme={theme}>
            <SectionHeader title={t("title")} subtitle={t("subtitle")} centered={false}/>
            <ul className="flex flex-col overflow-hidden rounded-lg sm:flex-row">
                {welcome.map((color) => (
                    <Cloth key={color.hex} color={color} name={t(`colors.${color.key}`)}/>
                ))}
            </ul>
            <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                {avoided.map((color) => (
                    <li key={color.hex} className="flex items-center gap-3 text-body text-text-secondary">
                        <CrossedOut color={color.hex}/>
                        <span>
                            {t(`colors.${color.key}`)}. {t("notAllowed")}
                        </span>
                    </li>
                ))}
            </ul>
        </Section>
    );
}

function Cloth({color, name}: Readonly<{ color: Color; name: string }>) {
    return (
        <li
            className="flex h-24 items-end p-5 transition-[flex-grow] duration-500 sm:h-96 sm:flex-1 sm:hover:grow-[1.35] motion-reduce:transition-none"
            style={{background: color.hex}}
        >
            <span className="rounded-pill bg-white px-4 py-1.5 text-small text-black">{name}</span>
        </li>
    );
}

function CrossedOut({color}: Readonly<{ color: string }>) {
    return (
        <span
            className="relative block h-10 w-10 overflow-hidden rounded-pill border border-border-strong"
            style={{background: color}}
            aria-hidden
        >
            <span className="absolute top-1/2 -left-1 h-0.5 w-12 -rotate-45 bg-primary"/>
        </span>
    );
}
