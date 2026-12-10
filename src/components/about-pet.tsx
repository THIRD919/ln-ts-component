import { useState } from "react";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardMedia from "@mui/material/CardMedia";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

import aboutPet1 from "../image/about-pet/about-pet-1.webp";
import aboutPet2 from "../image/about-pet/about-pet-2.webp";
import aboutPet3 from "../image/about-pet/about-pet-3.webp";
import aboutPet4 from "../image/about-pet/about-pet-4.webp";

interface PetImage {
  src: string;
  alt: string;
}

// รูปภาพและคำอธิบายของแต่ละรูป
const images: PetImage[] = [
  { src: aboutPet1, alt: "คลินิกฝังเข็มสำหรับสัตว์เลี้ยง" },
  { src: aboutPet2, alt: "สาระน่ารู้เกี่ยวกับสัตว์เลี้ยง ภาพที่ 2" },
  { src: aboutPet3, alt: "สาระน่ารู้เกี่ยวกับสัตว์เลี้ยง ภาพที่ 3" },
  {
    src: aboutPet4,
    alt: "หากสัตว์เลี้ยงตกใจเสียงพลุในวันลอยกระทงควรทำอย่างไร",
  },
];

export default function AboutPet() {
  // รูปที่กำลังเปิดดูแบบเต็ม (null = ปิดอยู่)
  const [selected, setSelected] = useState<PetImage | null>(null);

  return (
    <Container maxWidth="md">
      <div className="mt-10 mb-6 border-b border-[#e3edf2] pb-4 sm:mt-14 sm:mb-8">
        <h1 className="flex items-center gap-3 text-2xl leading-tight font-bold text-[#15577c] sm:text-3xl">
          <span
            className="h-8 w-1.5 shrink-0 rounded-full bg-[#9267a6] sm:h-9"
            aria-hidden="true"
          />
          ความรู้ต่างๆเกี่ยวกับสัตว์เลี้ยง
        </h1>
        <p className="mt-0 pl-4.5 text-sm text-[#647985] sm:text-base">
          สาระน่ารู้และวิธีดูแลสัตว์เลี้ยง จากทีมสัตวแพทย์ของศูนย์
        </p>
      </div>

      {/* xs: 1 รูป/แถว, sm: 2 รูป/แถว, md: 4 รูป/แถว */}
      <Grid container spacing={2} sx={{ mb: 6 }}>
        {images.map((img) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={img.src}>
            <Card sx={{ height: "100%" }}>
              <CardActionArea onClick={() => setSelected(img)}>
                {/* รูปเป็นโปสเตอร์แนวตั้ง แสดงส่วนบนเป็นตัวอย่าง กดเพื่อดูเต็ม */}
                <CardMedia
                  component="img"
                  image={img.src}
                  alt={img.alt}
                  loading="lazy"
                  sx={{
                    aspectRatio: "3 / 4",
                    objectFit: "cover",
                    objectPosition: "top",
                  }}
                />
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* ดูรูปขนาดเต็ม */}
      <Dialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        maxWidth="md"
        scroll="body"
      >
        <IconButton
          aria-label="ปิด"
          onClick={() => setSelected(null)}
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            bgcolor: "rgba(0,0,0,0.5)",
            color: "#fff",
            "&:hover": { bgcolor: "rgba(0,0,0,0.7)" },
          }}
        >
          <CloseIcon />
        </IconButton>
        {selected && (
          <img
            src={selected.src}
            alt={selected.alt}
            className="block h-auto w-full"
          />
        )}
      </Dialog>
    </Container>
  );
}
