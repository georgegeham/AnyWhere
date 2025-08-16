import { Box } from "@mui/material";
import MyDrawer from "./Components/MyDrawer";
import MyAppBar from "./Components/MyAppBar";
import { useEffect, useState } from "react";
import MainCard from "./Components/MainCard";
import AnnouncementCard from "./Components/AnnouncementCard";
import QuizzCard from "./Components/QuizzCard";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./Store/store";
import { fetchAnnouncements } from "./Store/Slices/announcementSlice";
import { fetchQuizzes } from "./Store/Slices/quizSlice";
const Dashboard = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const { isLoggedIn } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchAnnouncements());
      dispatch(fetchQuizzes());
    }
  }, [dispatch, isLoggedIn]);

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <MyAppBar handleDrawer={handleDrawerToggle} />
      <MyDrawer handleDrawer={handleDrawerToggle} mobileOpen={mobileOpen} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: "background.default",
          px: 3,
          pt: { xs: 12, md: 12 },
          mb: { xs: 25, md: 0 },
        }}
      >
        <Box sx={{ marginBottom: 3 }}>
          <MainCard />
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            width: "100%",
            gap: { xs: 2, md: 0 },
          }}
        >
          <Box sx={{ flex: 1 }}>
            <AnnouncementCard />
          </Box>
          <Box>
            <QuizzCard />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
