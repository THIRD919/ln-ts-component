import { Paper, Typography } from "@mui/material";
import { useAuth } from "../../auth/useAuth";

export default function Dashboard() {
    const { user } = useAuth();

    return (
        <Paper sx={{ p:4 }}>
            <Typography variant="h5" gutterBottom>
                ยินดีต้อนรับ {user?.name ?? user?.username}
            </Typography>
            <Typography color="text.secondary">
                นี่คือหน้าหลังบ้าน ส่วนจัดการเนื้อหาจะเพิ่มในอนาคต
            </Typography>
        </Paper>
    );
}