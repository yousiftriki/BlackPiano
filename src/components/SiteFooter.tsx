import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { DotLogo } from "./DotLogo";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  const socials = Object.entries(site.socials).filter(([, url]) => url);

  return (
    <footer className="footer">
      <div className="footer__cols">
        <ul className="footer__list">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
        {socials.length > 0 && (
          <ul className="footer__list">
            {socials.map(([name, url]) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noreferrer">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        )}
        {site.email && (
          <ul className="footer__list">
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
        )}
      </div>
      <div className="footer__mark">
        <DotLogo />
        <Image src={asset("/brand/jumper.png")} alt="" width={986} height={1211} className="footer__jumper" />
      </div>
      <p className="footer__legal">© {new Date().getFullYear()} Black Piano</p>
    </footer>
  );
}
