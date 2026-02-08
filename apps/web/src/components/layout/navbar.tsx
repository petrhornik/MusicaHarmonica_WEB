import { useTranslations } from "next-intl";
import Styles from "@/styles/navbar.module.css";
import Image from "next/image";
import Link from "next/link";
import LocaleSwitcher from "../other/LocaleSwitcher";

export default function Navbar() {
    const trans = useTranslations("navbar");

    return (
        <nav className={Styles.navbar}>
            <Link href="/"><Image className={Styles.logo} src={"/images/logo.png"} alt="Testing image" width={500} height={500}/></Link>
            <ul className={Styles.navList}>
                <li><Link href="/">{trans("home")}</Link></li>
                <li><Link href="/AboutUS">{trans("about")}</Link></li>
                <li><Link href="/kontakt">{trans("contact")}</Link></li>
            </ul>
            <LocaleSwitcher />
        </nav>
    )
}