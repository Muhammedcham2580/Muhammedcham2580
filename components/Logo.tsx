import Image from "next/image";
import logo from "@/public/images/logo.png";
import { SITE } from "@/lib/site";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className={`logo${light ? " logo-light" : ""}`} aria-label={`${SITE.name} home`}>
      <Image src={logo} alt={`${SITE.name} logo`} className="logo-img" priority={!light} />
    </a>
  );
}
