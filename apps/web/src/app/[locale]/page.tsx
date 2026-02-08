import Image from "next/image";
import { useTranslations } from "next-intl";
import Styles from "@/styles/homepage.module.css";

export default function Home() {
  const trans = useTranslations("homepage")

  return (
    <>
      <Image className={Styles.logo} src={"/images/file.svg"} alt="Testing image" width={32} height={32}/>
      <p>{trans("home")}</p>
    </>
  );
}
