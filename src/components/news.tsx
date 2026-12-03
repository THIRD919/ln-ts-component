import { useEffect, useState } from "react";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";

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

  useEffect(() => {
    getData()
      .then((data: NewsItem[]) => setNews(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Container maxWidth="md">
      <h1>ข่าวประชาสัมพันธ์</h1>
      {loading && <p>กำลังโหลด...</p>}
      {error && <p>เกิดข้อผิดพลาด: {error}</p>}
      <Grid container spacing={2}>
        {/* วนแสดงข้อมูลที่ได้จาก API */}
        {/* แสดงแค่ 6 ข่าวแรก, md: 4 = 12/4 = 3 ข่าวต่อแถว */}
        {news.slice(0, 6).map((a: NewsItem) => (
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
    </Container>
  );
}

