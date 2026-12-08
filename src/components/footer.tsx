import type { CSSProperties, ReactNode } from "react";
import type { SvgIconComponent } from "@mui/icons-material";
import InfoRounded from "@mui/icons-material/InfoRounded";
import ContactPhoneRounded from "@mui/icons-material/ContactPhoneRounded";
import LinkRounded from "@mui/icons-material/LinkRounded";
import ShareRounded from "@mui/icons-material/ShareRounded";
import HistoryEduRounded from "@mui/icons-material/HistoryEduRounded";
import FlagRounded from "@mui/icons-material/FlagRounded";
import GroupsRounded from "@mui/icons-material/GroupsRounded";
import AccountTreeRounded from "@mui/icons-material/AccountTreeRounded";
import ContactSupportRounded from "@mui/icons-material/ContactSupportRounded";
import PrivacyTipRounded from "@mui/icons-material/PrivacyTipRounded";
import SchoolRounded from "@mui/icons-material/SchoolRounded";
import PlaceRounded from "@mui/icons-material/PlaceRounded";
import PhoneIphoneRounded from "@mui/icons-material/PhoneIphoneRounded";
import LocalPhoneRounded from "@mui/icons-material/LocalPhoneRounded";
import EmailRounded from "@mui/icons-material/EmailRounded";
import OpenInNewRounded from "@mui/icons-material/OpenInNewRounded";
import logo from "../image/main logo/2.png";
import facebookLogo from "../image/main logo/facebook-logo.png";
import lineLogo from "../image/main logo/line logo.png";

const CURRENT_YEAR = new Date().getFullYear();

/** Dark-blue background with a fine diagonal dot pattern. */
const patternStyle: CSSProperties = {
  backgroundColor: "#15577c",
  backgroundImage:
    "radial-gradient(rgb(255 255 255 / 0.07) 1px, transparent 1.4px), radial-gradient(rgb(255 255 255 / 0.07) 1px, transparent 1.4px)",
  backgroundSize: "8px 8px",
  backgroundPosition: "0 0, 4px 4px",
};

type FooterLink = {
  label: string;
  href: string;
  icon: SvgIconComponent;
  external?: boolean;
};

const aboutLinks: FooterLink[] = [
  { label: "ประวัติความเป็นมา", href: "/about/history", icon: HistoryEduRounded },
  { label: "พันธกิจและวิสัยทัศน์", href: "/about/mission", icon: FlagRounded },
  { label: "ผู้บริหาร", href: "/about/executives", icon: GroupsRounded },
  { label: "โครงสร้างศูนย์", href: "/about/structure", icon: AccountTreeRounded },
];

const moreLinks: FooterLink[] = [
  { label: "ติดต่อเรา", href: "/contact", icon: ContactSupportRounded },
  { label: "นโยบายความเป็นส่วนตัว", href: "/privacy", icon: PrivacyTipRounded },
  {
    label: "เว็บไซต์คณะสัตวแพทยศาสตร์ มช.",
    href: "https://vmcmu.vet.cmu.ac.th/",
    icon: SchoolRounded,
    external: true,
  },
];

const contactLinks: (FooterLink & { note?: string })[] = [
  {
    label: "155 หมู่ที่ 2 ตำบลสุเทพ อำเภอเมือง จังหวัดเชียงใหม่ 50100",
    href: "https://maps.app.goo.gl/325L3W1bPJkyfQvL7",
    icon: PlaceRounded,
    external: true,
  },
  { label: "098 458 2500", href: "tel:0984582500", icon: PhoneIphoneRounded },
  { label: "053 948 031", href: "tel:053948031", icon: LocalPhoneRounded, note: "เวชระเบียน ชั้น 1" },
  { label: "053 948 112", href: "tel:053948112", icon: LocalPhoneRounded, note: "เวชระเบียน ชั้น 1" },
  { label: "053 948 123", href: "tel:053948123", icon: LocalPhoneRounded, note: "เวชระเบียน ชั้น 2" },
  { label: "053 948 120", href: "tel:053948120", icon: LocalPhoneRounded, note: "เวชระเบียนศัลยกรรม" },
  {
    label: "novel.vmcmu.service@gmail.com",
    href: "mailto:novel.vmcmu.service@gmail.com",
    icon: EmailRounded,
  },
];

function Heading({
  icon: Icon,
  first,
  accent,
}: {
  icon: SvgIconComponent;
  first: string;
  accent?: string;
}) {
  return (
    <h3 className="mb-5 flex items-center gap-2.5 border-b border-white/15 pb-3 text-base font-bold text-white">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#4b9cbb] to-[#9b7bb5] text-white shadow-[0_4px_12px_#0000002e]">
        <Icon sx={{ fontSize: 20 }} />
      </span>
      <span>
        {first} {accent && <span className="text-[#cdb6e2]">{accent}</span>}
      </span>
    </h3>
  );
}

function IconLink({ link, note }: { link: FooterLink; note?: ReactNode }) {
  const { icon: Icon } = link;
  return (
    <a
      className="group flex items-start gap-3 rounded-lg text-sm text-white/85 no-underline transition-colors duration-150 hover:text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#8ebed1]"
      href={link.href}
      {...(link.external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#a9d6e8] ring-1 ring-white/15 transition-colors duration-150 group-hover:bg-white group-hover:text-[#15577c]">
        <Icon sx={{ fontSize: 18 }} />
      </span>
      <span className="min-w-0 pt-1.5 leading-5 break-words">
        {link.label}
        {note && <span className="ml-2 text-xs text-white/55">{note}</span>}
        {link.external && (
          <OpenInNewRounded className="ml-1 align-[-2px] opacity-60" sx={{ fontSize: 14 }} />
        )}
      </span>
    </a>
  );
}

function LinkList({ links }: { links: (FooterLink & { note?: string })[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
      {links.map((link) => (
        <li key={link.href}>
          <IconLink link={link} note={link.note} />
        </li>
      ))}
    </ul>
  );
}

const socialBase =
  "inline-flex h-10 items-center gap-2 rounded-xl bg-white px-3.5 text-sm font-bold no-underline shadow-[0_4px_12px_#00000026] transition duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_#00000033] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#8ebed1]";

export default function Footer() {
  return (
    <footer
      className="relative text-white motion-reduce:**:transition-none"
      style={patternStyle}
    >
      <div className="h-1 w-full bg-linear-to-r from-[#4b9cbb] via-[#8ebed1] to-[#9b7bb5]" />

      <div className="mx-auto grid max-w-360 grid-cols-1 gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[auto_1fr_1.5fr_1.1fr] lg:gap-10 lg:px-10 lg:py-14">
        {/* Brand */}
        <div className="flex justify-center sm:justify-start">
          <a
            href="/"
            aria-label="NOVEL CMU หน้าหลัก"
            className="self-start rounded-2xl focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#8ebed1]"
          >
            <img
              src={logo}
              alt="NOVEL CMU"
              className="h-60 w-auto object-contain brightness-0 invert"
            />
          </a>
        </div>

        {/* About */}
        <nav aria-label="เกี่ยวกับเรา">
          <Heading icon={InfoRounded} first="เกี่ยวกับ" accent="เรา" />
          <LinkList links={aboutLinks} />
        </nav>

        {/* Contact */}
        <div>
          <Heading icon={ContactPhoneRounded} first="ช่องทางติดต่อ" accent="เรา" />
          <LinkList links={contactLinks} />
        </div>

        {/* More + social */}
        <div className="flex flex-col gap-8">
          <nav aria-label="ข้อมูลเพิ่มเติม">
            <Heading icon={LinkRounded} first="ข้อมูล" accent="เพิ่มเติม" />
            <LinkList links={moreLinks} />
          </nav>

          <div>
            <Heading icon={ShareRounded} first="ติดตาม" accent="เรา" />
            <div className="flex flex-wrap gap-2.5" aria-label="ช่องทางโซเชียล">
              <a
                className={`${socialBase} text-[#15577c]`}
                href="https://www.facebook.com/NOVEL.VMCMU/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook (เปิดแท็บใหม่)"
              >
                <img className="size-5" src={facebookLogo} alt="" width="20" height="20" />
                Facebook
              </a>
              <a
                className={`${socialBase} text-[#237442]`}
                href="https://line.me/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LINE (เปิดแท็บใหม่)"
              >
                <img className="size-5" src={lineLogo} alt="" width="20" height="20" />
                LINE
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#0f3f5a] px-4 py-3.5 text-center text-[11px] leading-5 tracking-wide text-white/75">
        © {CURRENT_YEAR} NORTHERN REGIONAL VETERINARY HEALTHCARE AND
        LEARNING CENTER. All rights reserved.
      </div>
    </footer>
  );
}
