import { useEffect, useRef, useState } from "react";
import ExpandMoreRounded from "@mui/icons-material/ExpandMoreRounded";
import MenuRounded from "@mui/icons-material/MenuRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import { novelLogo, facebookLogo, lineLogo } from "../image";

type NavItem = { label: string; href: string; newTab?: boolean };

type NavGroup = { title: string; items: NavItem[] };

type MenuItem = {
  label: string;
  href?: string;
  children?: NavItem[];
  groups?: NavGroup[];
};

const menuItems: MenuItem[] = [
  { label: "หน้าหลัก", href: "/home" },
  {
    label: "เกี่ยวกับเรา",
    children: [
      { label: "ประวัติความเป็นมา", href: "/about/history" },
      { label: "พันธกิจและวิสัยทัศน์", href: "/about/mission" },
      { label: "ผู้บริหาร", href: "/about/executives" },
      { label: "โครงสร้างศูนย์", href: "/about/structure" },
    ],
  },
  {
    label: "บริการของเรา",
    groups: [
      {
        title: "คลินิคพิเศษ",
        items: [
          { label: "คลินิกโรคผิวหนัง", href: "/services/dermatology" },
          { label: "คลินิกโรคตา", href: "/services/ophthalmology" },
          { label: "คลินิกช่องปากและทันตกรรม", href: "/services/dentistry" },
          { label: "คลินิกกระดูกและข้อต่อ", href: "/services/orthopedics" },
          { label: "คลินิกหัวใจและหลอดเลือด", href: "/services/cardiology" },
          { label: "คลินิกระบบประสาทและสมอง", href: "/services/neurology" },
          { label: "คลินิกโรคแมว", href: "/services/feline" },
          { label: "คลินิกโรคเนื้องอก", href: "/services/oncology" },
          { label: "คลินิกกายภาพบำบัด", href: "/services/physiotherapy" },
          {
            label: "คลินิกฮอร์โมนและต่อมไร้ท่อ",
            href: "/services/endocrinology",
          },
          {
            label: "คลินิกระบบทางเดินอาหาร",
            href: "/services/gastroenterology",
          },
          { label: "คลินิกโรคไต", href: "/services/nephrology" },
          { label: "คลินิกฝังเข็ม", href: "/services/acupuncture" },
          { label: "คลินิกสัตว์เลี้ยงชนิดพิเศษ", href: "/services/exotic" },
          { label: "คลินิกสัตว์น้ำ", href: "/services/aquatic" },
        ],
      },
      {
        title: "ศัลยกรรม",
        items: [
          {
            label: "ศัลยกรรมเนื้อเยื่ออ่อน",
            href: "/services/soft-tissue-surgery",
          },
          { label: "ศัลยกรรมกระดูก", href: "/services/orthopedic-surgery" },
          { label: "วิสัญญี", href: "/services/anesthesiology" },
          { label: "ทันตกรรมและช่องปาก", href: "/services/dental-surgery" },
          { label: "ส่องกล้องตรวจ", href: "/services/endoscopy" },
        ],
      },
      {
        title: "หน่วยทัศนวินิจฉัย",
        items: [
          { label: "ศูนย์อัลตร้าซาวน์", href: "/services/ultrasound" },
          { label: "X-Ray", href: "/services/x-ray" },
          { label: "CT Scan", href: "/services/ct-scan" },
        ],
      },
      {
        title: "อื่นๆ",
        items: [
          {
            label: "ห้องปฏิบัติการโลหิตวิทยา",
            href: "/services/hematology-lab",
          },
          { label: "หออภิบาลสัตว์ป่วย", href: "/services/icu" },
          { label: "หน่วยฉุกเฉิน", href: "/services/emergency" },
          { label: "อายุรกรรมทั่วไป", href: "/services/internal-medicine" },
        ],
      },
    ],
  },
  {
    label: "ข่าวประกาศ",
    children: [
      { label: "ข่าวประชาสัมพันธ", href: "/news/announcements" },
      { label: "ความรู้เกี่ยวกับสัตวเลี้ยง", href: "/news/pet-knowledge" },
    ],
  },
  {
    label: "ติดต่อเรา",
    children: [
      { label: "ติดต่อเรา", href: "/contacts/contact" },
      {
        label: "นโยบายความเป็นส่วนตัว",
        href: "https://vmcmu.vet.cmu.ac.th/pages/PDPA/PDPA#gallery",
        newTab: true,
      },
      {
        label: "เว็บไซต์คณะสัตวแพทยศาสตร์ มช.",
        href: "https://www.vet.cmu.ac.th/",
        newTab: true,
      },
    ],
  },
];

const navLinkClasses =
  "relative flex min-h-12 w-full items-center justify-between gap-1 rounded-[10px] border-0 px-3.5 py-3 text-sm font-medium whitespace-nowrap transition-colors duration-150 hover:bg-[#edf5f9] hover:text-[#14577b] min-[992px]:min-h-11 min-[992px]:w-auto min-[992px]:px-2.5 min-[992px]:py-2.5 min-[1200px]:px-[13px]";
const submenuLinkClasses =
  "block rounded-lg text-[13px] leading-[1.6] text-[#4a6270] transition-colors duration-150 hover:bg-[#edf5f9] hover:text-[#15577c]";
const panelClasses =
  "my-2 rounded-xl border border-[#e0eaf0] bg-[#f7fafc] min-[992px]:absolute min-[992px]:my-0 min-[992px]:rounded-2xl min-[992px]:bg-white min-[992px]:shadow-[0_8px_20px_#153b5410,0_24px_56px_#153b541a]";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hoverCloseTimer = useRef<number | undefined>(undefined);
  // เปิดเมนูด้วยการชี้เมาส์ เฉพาะจอ desktop ที่มีเมาส์ (มือถือ/แท็บเล็ตยังใช้การแตะเหมือนเดิม)
  const canHover = () =>
    window.matchMedia("(hover: hover) and (min-width: 992px)").matches;
  const openOnHover = (label: string) => {
    if (!canHover()) return;
    window.clearTimeout(hoverCloseTimer.current);
    setOpenMenu(label);
  };
  const closeOnHoverLeave = () => {
    if (!canHover()) return;
    // หน่วงเวลาเล็กน้อย กันเมนูปิดตอนเลื่อนเมาส์ผ่านช่องว่างระหว่างปุ่มกับแผงเมนู
    hoverCloseTimer.current = window.setTimeout(() => setOpenMenu(null), 150);
  };
  const closeMenus = () => {
    window.clearTimeout(hoverCloseTimer.current);
    setOpenMenu(null);
    setIsMobileOpen(false);
  };

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
        setIsMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 border-t-4 border-t-[#15577c] border-b border-b-[#e3edf2] bg-white text-[#254454] shadow-[0_4px_12px_#17456106,0_12px_32px_#17456108] [&_a]:no-underline [&_button]:cursor-pointer [&_a:focus-visible]:outline-3 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-[#4b9cbb] [&_button:focus-visible]:outline-3 [&_button:focus-visible]:outline-offset-4 [&_button:focus-visible]:outline-[#4b9cbb] motion-reduce:**:transition-none"
      aria-label="เมนูหลัก"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (openMenu) {
          const index = menuItems.findIndex((item) => item.label === openMenu);
          menuRefs.current[index]?.focus();
          setOpenMenu(null);
        } else if (isMobileOpen) {
          setIsMobileOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <div className="relative mx-auto flex min-h-20 max-w-360 flex-wrap items-center justify-between gap-0 px-5 py-2.5 min-[992px]:min-h-25 min-[992px]:flex-nowrap min-[992px]:gap-4 min-[992px]:px-6 min-[992px]:py-3 min-[1200px]:gap-7 min-[1200px]:px-10">
        <a
          className="flex shrink-0 items-center gap-2 min-[480px]:gap-3"
          href="/"
          aria-label="NOVEL CMU หน้าหลัก"
          onClick={closeMenus}
        >
          <img
            className="size-18 object-contain min-[992px]:size-22"
            src={novelLogo}
            alt=""
            width="80"
            height="80"
          />
          <span className="flex flex-col">
            <span className="mb-1 text-[22px] leading-none font-extrabold tracking-wide text-[#15577c] min-[480px]:text-2xl min-[1200px]:text-[30px]">
              NOVEL <span className="text-[#9b7bb5]">CMU</span>
            </span>
            <span className="text-[5.5px] leading-tight tracking-[0.02em] text-[#7d8f9a] uppercase min-[480px]:text-[6px] min-[992px]:hidden min-[1200px]:block min-[1200px]:text-[6.5px]">
              NORTHERN REGIONAL VETERINARY HEALTHCARE AND LEARNING CENTER
            </span>
            <span className="text-[10px] leading-snug font-medium text-[#15577c] min-[480px]:text-[11px] min-[992px]:hidden min-[1200px]:block min-[1200px]:text-[13px]">
              ศูนย์การเรียนรู้และส่งเสริมสุขภาพทางสัตวแพทย์ภาคเหนือ
            </span>
          </span>
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="flex size-11 items-center justify-center rounded-xl border border-[#dfebf1] bg-[#f4f8fa] text-[#15577c] min-[992px]:hidden"
          aria-expanded={isMobileOpen}
          aria-controls="primary-navigation"
          aria-label={isMobileOpen ? "ปิดเมนูหลัก" : "เปิดเมนูหลัก"}
          onClick={() => {
            setIsMobileOpen(!isMobileOpen);
            setOpenMenu(null);
          }}
        >
          {isMobileOpen ? <CloseRounded /> : <MenuRounded />}
        </button>
        <div
          id="primary-navigation"
          className={`${isMobileOpen ? "flex" : "hidden"} max-h-[calc(100dvh-100px)] basis-full flex-col items-stretch gap-4 overflow-y-auto pt-4 pb-2 min-[992px]:flex min-[992px]:max-h-none min-[992px]:basis-auto min-[992px]:flex-row min-[992px]:items-center min-[992px]:gap-3 min-[992px]:overflow-visible min-[992px]:p-0 min-[1200px]:gap-6`}
        >
          <ul className="m-0 flex list-none flex-col items-stretch gap-1 p-0 min-[992px]:flex-row min-[992px]:items-center">
            {menuItems.map((item, index) => {
              const isOpen = openMenu === item.label;
              const panelId = `nav-panel-${index}`;
              const isCurrent = Boolean(
                item.href &&
                (window.location.pathname === item.href ||
                  (item.href === "/home" && window.location.pathname === "/")),
              );
              return (
                <li
                  key={item.label}
                  className={item.groups ? "static" : "relative"}
                  onMouseEnter={
                    item.href ? undefined : () => openOnHover(item.label)
                  }
                  onMouseLeave={item.href ? undefined : closeOnHoverLeave}
                >
                  {item.href ? (
                    <a
                      className={`${navLinkClasses} text-[#3e5664] aria-[current=page]:bg-[#edf5f9] aria-[current=page]:text-[#14577b] min-[992px]:aria-[current=page]:after:absolute min-[992px]:aria-[current=page]:after:bottom-0.75 min-[992px]:aria-[current=page]:after:left-1/2 min-[992px]:aria-[current=page]:after:h-0.75 min-[992px]:aria-[current=page]:after:w-4 min-[992px]:aria-[current=page]:after:-translate-x-1/2 min-[992px]:aria-[current=page]:after:rounded min-[992px]:aria-[current=page]:after:bg-[#15577c] min-[992px]:aria-[current=page]:after:content-['']`}
                      href={item.href}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={closeMenus}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <button
                      ref={(element) => {
                        menuRefs.current[index] = element;
                      }}
                      id={`nav-trigger-${index}`}
                      type="button"
                      className={`${navLinkClasses} ${isOpen ? "bg-[#edf5f9] text-[#14577b]" : "bg-transparent text-[#3e5664]"}`}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setOpenMenu(isOpen && !canHover() ? null : item.label)
                      }
                    >
                      {item.label}
                      <ExpandMoreRounded
                        className={`transition-transform duration-150 ${isOpen ? "rotate-180 text-[#15577c]" : "text-[#8296a2]"}`}
                        fontSize="small"
                      />
                    </button>
                  )}
                  {isOpen && item.children && (
                    <ul
                      id={panelId}
                      className={`${panelClasses} list-none p-1.5 min-[992px]:top-[calc(100%+14px)] min-[992px]:right-0 min-[992px]:w-max min-[992px]:min-w-60 min-[992px]:max-w-[min(340px,90vw)] min-[992px]:p-2.5`}
                      aria-labelledby={`nav-trigger-${index}`}
                    >
                      {item.children.map((link) => (
                        <li key={link.href}>
                          <a
                            className={`${submenuLinkClasses} px-3.5 py-2.75`}
                            href={link.href}
                            onClick={closeMenus}
                            {...(link.newTab && {
                              target: "_blank",
                              rel: "noopener noreferrer",
                            })}
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                  {isOpen && item.groups && (
                    <div
                      id={panelId}
                      className={`${panelClasses} p-4 min-[992px]:inset-x-6 min-[992px]:top-[calc(100%-2px)] min-[992px]:max-h-[calc(100dvh-125px)] min-[992px]:overflow-y-auto min-[992px]:p-6`}
                      aria-labelledby={`nav-trigger-${index}`}
                    >
                      <div className="mb-5.5 flex items-baseline justify-between gap-3 border-b border-[#e5edf2] pb-4">
                        <span className="text-lg font-bold text-[#15577c]">
                          บริการของเรา
                        </span>
                        <span className="hidden text-xs text-[#718591] min-[992px]:block">
                          ดูแลทุกช่วงชีวิตของสัตว์เลี้ยง
                        </span>
                      </div>
                      <div className="grid grid-cols-1 items-start gap-x-4 gap-y-6 min-[480px]:grid-cols-2 min-[992px]:grid-cols-[2fr_1fr_1fr] min-[992px]:gap-6">
                        {item.groups.map((group, groupIndex) => (
                          <div
                            key={group.title}
                            className={
                              groupIndex === 0
                                ? "min-[480px]:col-span-2 min-[992px]:col-span-1 min-[992px]:row-span-2"
                                : undefined
                            }
                          >
                            <h3 className="mb-2.5 border-l-[3px] border-[#8ebed1] pl-2.5 text-sm font-bold text-[#15577c]">
                              {group.title}
                            </h3>
                            <ul
                              className={
                                groupIndex === 0
                                  ? "m-0 grid list-none grid-cols-1 gap-x-2 p-0 min-[480px]:grid-cols-2"
                                  : "m-0 list-none p-0"
                              }
                            >
                              {group.items.map((link) => (
                                <li key={link.href}>
                                  <a
                                    className={`${submenuLinkClasses} px-2.5 py-1.75`}
                                    href={link.href}
                                    onClick={closeMenus}
                                  >
                                    {link.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <div
            className="flex gap-2 border-t border-[#e3edf2] pt-4 min-[992px]:border-t-0 min-[992px]:border-l min-[992px]:pt-0 min-[992px]:pl-3 min-[1200px]:pl-5"
            aria-label="ช่องทางโซเชียล"
          >
            <a
              className="inline-flex h-10 min-w-10 items-center justify-center rounded-xl bg-[#edf5f9] text-[#15577c] transition duration-150 hover:-translate-y-0.5 hover:bg-[#dfedf5]"
              href="https://www.facebook.com/NOVEL.VMCMU/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook (เปิดแท็บใหม่)"
            >
              <img
                className="h-5 w-5"
                src={facebookLogo}
                alt=""
                width="20"
                height="20"
              />
            </a>
            <a
              className="inline-flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-xl bg-[#edf7ef] px-3 text-xs font-bold text-[#237442] transition duration-150 hover:-translate-y-0.5 hover:bg-[#dff0e3]"
              href="https://line.me/"
              target="_blank"
              rel="noreferrer"
              aria-label="LINE (เปิดแท็บใหม่)"
            >
              <img
                className="h-5 w-5"
                src={lineLogo}
                alt=""
                width="20"
                height="20"
              />
              <span>LINE</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
