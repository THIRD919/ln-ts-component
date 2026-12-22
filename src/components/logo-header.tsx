import Container from "@mui/material/Container";
import { vetCmuLogo, novelCmuLogo, cmuSealLogo } from "../image";

/* ---------- ส่วนเนื้อหา: แก้ข้อความ/รูปได้ที่นี่ ---------- */
const title = "ศูนย์การเรียนรู้และส่งเสริมสุขภาพทางสัตวแพทย์ภาคเหนือ";

const logos = [
  { src: vetCmuLogo,   alt: "คณะสัตวแพทยศาสตร์ มหาวิทยาลัยเชียงใหม่",  size: "h-24 md:h-32" },
  { src: novelCmuLogo, alt: "NOVEL CMU",                            size: "h-32 md:h-60" }, // ตัวกลางใหญ่กว่า
  { src: cmuSealLogo,  alt: "มหาวิทยาลัยเชียงใหม่",                   size: "h-24 md:h-32" },
];

/* ---------- ส่วนแสดงผล ---------- */
export default function LogoHeader() {
  return (
    <section className="bg-white py-8 md:py-12">
      <Container maxWidth="lg" className="flex flex-col items-center gap-6">
        {/* แถวโลโก้ */}
        <div className="flex items-center justify-center gap-6 md:gap-16">
          {logos.map((logo) => (
            <img
              key={logo.alt}
              src={logo.src}
              alt={logo.alt}
              className={`${logo.size} w-auto object-contain`}
            />
          ))}
        </div>

        {/* ข้อความ */}
        <h2 className="text-center text-xl font-semibold text-[#1e4e8c] md:text-1xl">
          {title}
        </h2>
      </Container>
    </section>
  );
}