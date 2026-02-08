import { useTranslations } from "next-intl"

export default function AboutUS() {
    const trans = useTranslations("about");
    
    return (
        <div>
            <h1>{trans("title")}</h1>
            <p>{trans("description")}</p>
        </div>
    )
}