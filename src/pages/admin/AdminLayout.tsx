import { Outlet, useNavigate } from "react-router";
import { AppBar, Box, Button, Container, Toolbar, Typography } from "@mui/material";
import { useAuth } from "../../auth/useAuth";


export default function AdminLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        await logout();
        navigate("/admin/login", { replace: true });
    }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.100" }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            หลังบ้าน
          </Typography>
          <Typography sx={{ mr: 2 }}>{user?.name ?? user?.username}</Typography>
          <Button color="inherit" onClick={handleLogout}>
            ออกจากระบบ
          </Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
}