import Styles from "@/styles/footer.module.css";
import { useTranslations } from "next-intl";

export default function Footer() {
    const trans = useTranslations("footer");
    return (
        <footer className={Styles.footer}>
            <p>{trans("copyright")}</p>
        </footer>
    );
}