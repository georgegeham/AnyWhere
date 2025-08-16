import { Typography, Button, Box } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../Store/store";
import { loginUser } from "../Store/Slices/authSlice";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
function RequireAuth({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch<AppDispatch>();
  const { isLoggedIn } = useSelector((state: RootState) => state.auth);
  const { t, i18n } = useTranslation();
  useEffect(() => {
    document.dir = i18n.language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);
  const handleLogin = async () => {
    dispatch(loginUser());
  };
  if (!isLoggedIn) {
    return (
      <Box
        component="main"
        sx={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          alignItems: "center",
          height: "100vh",
          width: "100vw",
          textAlign: "center",
        }}
      >
        <Typography variant="h6" gutterBottom>
          {t("login_message")}
        </Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={() => {
            handleLogin();
          }}
        >
          {t("go_login")}
        </Button>
      </Box>
    );
  }

  return <>{children}</>;
}

export default RequireAuth;
