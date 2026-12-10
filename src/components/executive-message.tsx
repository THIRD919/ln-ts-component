import type { ReactNode } from "react";
import Container from "@mui/material/Container";
import CreateIcon from "@mui/icons-material/Create";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import TrackChangesIcon from "@mui/icons-material/TrackChanges";
import VerifiedIcon from "@mui/icons-material/Verified";
import HandshakeIcon from "@mui/icons-material/Handshake";

/* ------------------------------------------------------------------ */
/* ส่วนที่ 1: เนื้อหา — ต้องการแก้ข้อความ ให้แก้เฉพาะในส่วนนี้            */
/* ------------------------------------------------------------------ */

// ข้อความที่ต้องการเน้น (ตัวหนา สีเหลือง)
function Highlight({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-[#fde68a]">"{children}"</strong>;
}

const title = "สารจากผู้บริหาร";

// ย่อหน้าเปิด (แสดงก่อนกล่อง "หัวใจสำคัญ")
const introParagraphs: ReactNode[] = [
  <>
    ศูนย์การเรียนรู้และส่งเสริมสุขภาพทางสัตวแพทย์ภาคเหนือ (Northern Regional
    Veterinary Healthcare and Learning Center: NOVEL)
    ก่อตั้งขึ้นภายใต้คณะสัตวแพทยศาสตร์ มหาวิทยาลัยเชียงใหม่ ด้วยปณิธานที่จะเป็น{" "}
    <Highlight>
      โรงพยาบาลสัตว์ส่งต่อและศูนย์การเรียนรู้ทางสัตวแพทย์ระดับสากล
    </Highlight>{" "}
    โดยมุ่งพัฒนาระบบบริการสุขภาพสัตว์ที่มีคุณภาพ เชื่อมโยงการรักษาพยาบาล
    การเรียนการสอน การวิจัย และการบริการวิชาการเข้าด้วยกัน
    เพื่อสร้างประโยชน์สูงสุดต่อสัตว์ป่วย เจ้าของสัตว์
    และวิชาชีพสัตวแพทย์ของประเทศ
  </>,
  <>
    ตลอดระยะเวลาที่ผ่านมา NOVEL ได้ยึดมั่นในพันธกิจสำคัญ 5 ประการ ได้แก่
    การให้บริการทางสัตวแพทย์ด้วยมาตรฐานสากลและเทคโนโลยีที่ทันสมัย
    การพัฒนาการเรียนรู้และการฝึกปฏิบัติทางคลินิกอย่างมีคุณภาพ
    การสนับสนุนงานวิจัยและนวัตกรรมเพื่อยกระดับการรักษา
    การถ่ายทอดองค์ความรู้และสร้างเครือข่ายวิชาชีพทั้งในและต่างประเทศ
    ตลอดจนการบริหารองค์กรภายใต้หลักคุณภาพและธรรมาภิบาล
    ซึ่งเป็นรากฐานสำคัญของการพัฒนาองค์กรอย่างยั่งยืน
  </>,
];

// กล่องเน้น "หัวใจสำคัญ"
const coreBox = {
  title: "หัวใจสำคัญของการก่อตั้ง NOVEL",
  body: (
    <>
      คือการเป็น Veterinary Referral Hospital
      ที่สามารถเชื่อมโยงการดูแลรักษาสัตว์ป่วยระหว่างคลินิกสัตวแพทย์
      โรงพยาบาลสัตว์ และสถาบันการศึกษาทั่วภาคเหนือ
      เพื่อให้สัตว์ป่วยได้รับการรักษาที่เหมาะสมตามศักยภาพของแต่ละหน่วยบริการ
      พร้อมทั้งสนับสนุนการแลกเปลี่ยนองค์ความรู้และประสบการณ์ทางวิชาชีพระหว่างสัตวแพทย์ผู้ประกอบวิชาชีพ
    </>
  ),
};

// ย่อหน้าหลังกล่อง "หัวใจสำคัญ"
const visionParagraph: ReactNode = (
  <>
    ในปี พ.ศ. 2569 ศูนย์ได้กำหนด{" "}
    <Highlight>
      Quality Beyond Treatment: Excellence in Referral and Client Experience
    </Highlight>{" "}
    เป็นแนวทางสำคัญในการพัฒนาองค์กร
    โดยมุ่งยกระดับทั้งคุณภาพการรักษาและประสบการณ์ของผู้รับบริการ (Client
    Experience) ตั้งแต่ระบบการนัดหมาย การรับส่งต่อผู้ป่วย
    การสื่อสารข้อมูลทางการแพทย์ การประสานงานกับสัตวแพทย์ผู้ส่งต่อ
    การดูแลเจ้าของสัตว์ระหว่างการรักษา ตลอดจนการติดตามผลหลังการรักษา
    เพื่อให้ทุกกระบวนการมีมาตรฐาน โปร่งใส รวดเร็ว
    และสร้างความเชื่อมั่นแก่ผู้รับบริการและสัตวแพทย์เครือข่าย
  </>
);

// การ์ด 2 ใบ (เพิ่ม/ลบการ์ดได้ที่นี่)
const cards: { icon: ReactNode; title: string; body: string }[] = [
  {
    icon: <VerifiedIcon fontSize="small" className="text-[#6ee7b7]" />,
    title: "การบริหารคุณภาพระดับสากล",
    body: "เพื่อสนับสนุนการพัฒนาองค์กรอย่างเป็นระบบ NOVEL ได้นำหลักการบริหารคุณภาพระดับสากลมาประยุกต์ใช้ในการดำเนินงาน โดยมุ่งสู่การพัฒนาระบบบริหารคุณภาพตาม ISO 9001:2015 เพื่อยกระดับประสิทธิภาพของกระบวนการทำงานและการปรับปรุงคุณภาพอย่างต่อเนื่อง ควบคู่กับการนำมาตรฐาน Thai Animal Hospital Accreditation (TASHA) มาใช้เป็นกรอบในการพัฒนาคุณภาพโรงพยาบาลสัตว์ ทั้งด้านความปลอดภัยของผู้ป่วย มาตรฐานการรักษา การบริหารความเสี่ยง การพัฒนาบุคลากร และการสร้างวัฒนธรรมคุณภาพภายในองค์กร ทั้งนี้เพื่อให้ NOVEL ก้าวสู่การเป็นโรงพยาบาลสัตว์มหาวิทยาลัยที่ได้รับการยอมรับในระดับประเทศและระดับนานาชาติ",
  },
  {
    icon: <HandshakeIcon fontSize="small" className="text-[#c4b5fd]" />,
    title: "โครงการ CVR-APP",
    body: "ในขณะเดียวกัน คณะสัตวแพทยศาสตร์ มหาวิทยาลัยเชียงใหม่ ได้ริเริ่ม โครงการ CMU Veterinary Referral & Academic Partnership Program (CVR-APP) โดยมี NOVEL เป็นหน่วยงานหลักในการบริหารจัดการโครงการ เพื่อสร้างเครือข่ายความร่วมมือด้านการส่งต่อผู้ป่วย การพัฒนาวิชาชีพ การวิจัย และการบริการวิชาการกับคลินิกสัตวแพทย์ โรงพยาบาลสัตว์ และองค์กรวิชาชีพ เราเชื่อมั่นว่าการยกระดับคุณภาพการรักษาสัตว์ในอนาคตจะเกิดขึ้นได้จาก เครือข่ายความร่วมมือที่เข้มแข็ง การแลกเปลี่ยนองค์ความรู้ และการพัฒนามาตรฐานร่วมกัน มากกว่าการดำเนินงานขององค์กรใดองค์กรหนึ่งเพียงลำพัง",
  },
];

const closing =
  "ในนามของผู้บริหารศูนย์การเรียนรู้และส่งเสริมสุขภาพทางสัตวแพทย์ภาคเหนือ ผมขอขอบคุณสัตวแพทย์ เจ้าของสถานพยาบาลสัตว์ หน่วยงานภาครัฐ ภาคเอกชน และพันธมิตรทุกภาคส่วน ที่ให้ความไว้วางใจและร่วมเดินเคียงข้างกับเรามาโดยตลอด เราจะยังคงยึดมั่นในปณิธานของการเป็น โรงพยาบาลสัตว์ส่งต่อและศูนย์การเรียนรู้ทางสัตวแพทย์ระดับสากล พร้อมพัฒนาองค์กรอย่างไม่หยุดยั้ง เพื่อยกระดับคุณภาพการรักษา พัฒนาวิชาชีพ และสร้างเครือข่ายบริการสัตวแพทย์ที่เข้มแข็ง เพื่อประโยชน์สูงสุดของสัตว์ เจ้าของสัตว์ และสังคมไทยอย่างยั่งยืน";

const slogan =
  "Together We Advance Veterinary Excellence through Partnership, Learning, and Quality.";

/* ------------------------------------------------------------------ */
/* ส่วนที่ 2: หน้าตา (layout) — ปกติไม่ต้องแก้                           */
/* ------------------------------------------------------------------ */

// กล่องโปร่งแสงที่ใช้ซ้ำ
const glassBox =
  "rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm";

export default function ExecutiveMessage() {
  return (
    <Container maxWidth="md" sx={{ my: { xs: 5, sm: 7 } }}>
      <section
        aria-labelledby="executive-message-title"
        className="relative overflow-hidden rounded-2xl bg-linear-to-br from-[#15577c] via-[#1e5f94] to-[#9267a6] p-5 text-white shadow-xl sm:p-8"
      >
        {/* หัวข้อ */}
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2
            id="executive-message-title"
            className="flex items-center gap-3 text-xl font-bold sm:text-2xl"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20">
              <CreateIcon fontSize="small" />
            </span>
            {title}
          </h2>
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/60"
            aria-hidden="true"
          >
            <FormatQuoteIcon />
          </span>
        </div>

        {/* ย่อหน้าเปิด */}
        <div className="space-y-4 text-sm leading-relaxed text-white/90 sm:text-[15px]">
          {introParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* กล่อง หัวใจสำคัญ */}
        <div className={`${glassBox} my-6 p-4 sm:p-5`}>
          <h3 className="mb-1 flex items-center gap-2 font-semibold">
            <TrackChangesIcon fontSize="small" className="text-[#fde68a]" />
            {coreBox.title}
          </h3>
          <p className="text-sm leading-relaxed text-white/85">
            {coreBox.body}
          </p>
        </div>

        {/* ย่อหน้าวิสัยทัศน์ */}
        <p className="text-sm leading-relaxed text-white/90 sm:text-[15px]">
          {visionParagraph}
        </p>

        {/* การ์ด: มือถือ 1 คอลัมน์, จอใหญ่ 2 คอลัมน์ */}
        <div className="my-6 grid gap-4 sm:grid-cols-2">
          {cards.map((card) => (
            <div key={card.title} className={`${glassBox} p-4`}>
              <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold">
                {card.icon}
                {card.title}
              </h3>
              <p className="text-xs leading-relaxed text-white/80 sm:text-[13px]">
                {card.body}
              </p>
            </div>
          ))}
        </div>

        {/* ปิดท้าย */}
        <div className="border-t border-white/20 pt-5">
          <p className="text-xs leading-relaxed text-white/75 sm:text-[13px]">
            {closing}
          </p>
          <p className="mt-4 text-base font-medium italic sm:text-lg">
            "{slogan}"
          </p>
        </div>
      </section>
    </Container>
  );
}
