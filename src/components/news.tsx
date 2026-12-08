import { useEffect, useState } from "react";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import Pagination from "@mui/material/Pagination";

const PER_PAGE = 6; // จำนวนข่าวต่อหน้า

async function getData() {
  const res = await fetch("https://melivecode.com/api/attractions");
  if (!res.ok) {
    throw new Error("Failed to fetch news");
  }
  return res.json();
}

interface NewsItem {
  id: number;
  name: string;
  detail: string;
  coverimage: string;
}

export default function News() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  // คำนวณจำนวนหน้าทั้งหมด และตัดข่าวเฉพาะหน้าปัจจุบัน
  const totalPages = Math.ceil(news.length / PER_PAGE);
  const pageItems = news.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const handlePageChange = (_event: unknown, value: number) => {
    setPage(value); // เปลี่ยนเฉพาะข่าวที่แสดง ไม่เลื่อนหน้าจอ
  };

  useEffect(() => {
    getData()
      .then((data: NewsItem[]) => setNews(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Container maxWidth="md">
      <div className="mt-10 mb-6 border-b border-[#e3edf2] pb-4 sm:mt-14 sm:mb-8">
        <h1 className="flex items-center gap-3 text-2xl leading-tight font-bold text-[#15577c] sm:text-3xl">
          <span className="h-8 w-1.5 shrink-0 rounded-full bg-[#9267a6] sm:h-9" aria-hidden="true" />
          ข่าวประชาสัมพันธ์
        </h1>
        <p className="mt-0 pl-[18px] text-sm text-[#647985] sm:text-base">
          ติดตามข่าวสารและกิจกรรมล่าสุดของศูนย์
        </p>
      </div>
      {loading && <p>กำลังโหลด...</p>}
      {error && <p>เกิดข้อผิดพลาด: {error}</p>}
      <Grid container spacing={2}>
        {/* วนแสดงข้อมูลที่ได้จาก API */}
        {/* แสดงหน้าละ 6 ข่าว, md: 4 = 12/4 = 3 ข่าวต่อแถว */}
        {pageItems.map((a: NewsItem) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={a.id}>
            <Card sx={{ height: "100%" }}>
              <CardMedia sx={{ height: 140 }} image={a.coverimage} title={a.name} />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  {a.name}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  {a.detail}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small">อ่านเพิ่มเติม</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* ปุ่มเลขหน้า (แสดงเมื่อมีมากกว่า 1 หน้า) */}
      {totalPages > 1 && (
        <Pagination
          count={totalPages}
          page={page}
          onChange={handlePageChange}
          shape="rounded"
          sx={{
            mt: 3,
            mb: 3,
            "& .MuiPaginationItem-root": { bgcolor: "#e5e7eb", borderRadius: 1 },
            "& .MuiPaginationItem-root.Mui-selected": { bgcolor: "#0b4a7a", color: "#fff" },
            "& .MuiPaginationItem-root.Mui-selected:hover": { bgcolor: "#08385c" },
          }}
        />
      )}
    </Container>
  );
}

