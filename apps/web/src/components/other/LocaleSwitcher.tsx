"use client";

import { useLocale } from "next-intl";
import Image from "next/image";
    
export default function LocaleSwitcher() {
    const locale = useLocale();

     const handleLangMenu = () => {
        
    }

    return(
        <div onClick={() => handleLangMenu} className="flex items-center gap-2 cursor-pointer">
            <p>{locale == "cs" ? "CZ" : "EN"}</p>
            <Image src={locale == "cs" ? "/images/cz_flag.png" : "/images/en_flag.png"} alt="Testing image" width={30} height={50} className="rounded-full"/>
        </div>
    )
}