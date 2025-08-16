import {
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  Link,
  Container,
  CircularProgress,
  Alert,
} from "@mui/material";
import { useSelector } from "react-redux";
import type { RootState } from "../Store/store";
import { formatTimeAgo } from "../utils/helper";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";

export default function AnnouncementCard() {
  const { announcements, loading, error } = useSelector(
    (state: RootState) => state.announcements
  );

  const { t, i18n } = useTranslation();
  useEffect(() => {
    document.dir = i18n.language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);
  if (loading) {
    return (
      <Container sx={{ width: "100%", mr: 0 }}>
        <Card
          sx={{
            height: "400px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CircularProgress />
        </Card>
      </Container>
    );
  }

  if (error) {
    return (
      <Container sx={{ width: "100%", mr: 0 }}>
        <Card sx={{ height: "400px" }}>
          <CardContent>
            <Alert severity="error">{error}</Alert>
          </CardContent>
        </Card>
      </Container>
    );
  }

  return (
    <Container sx={{ width: "100%", mr: 0 }}>
      <Card
        sx={{
          height: "400px",
          overflow: "hidden",
          backgroundColor: "#fafafa",
          border: "1px solid #e0e0e0",
        }}
      >
        <CardContent sx={{ padding: "16px" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 2,
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                color: "#424242",
                fontSize: "18px",
              }}
            >
              {t("announcements")}
            </Typography>
            <Link
              href="#"
              sx={{
                color: "#4FC3F7",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: "medium",
              }}
            >
              {t("view_all")}
            </Link>
          </Box>

          <Typography
            variant="body2"
            sx={{
              color: "#9e9e9e",
              fontSize: "12px",
              marginBottom: 2,
            }}
          >
            {t("latest_announcements")}
          </Typography>

          <Box sx={{ maxHeight: "300px", overflowY: "auto" }}>
            {announcements.length === 0 ? (
              <Typography
                variant="body2"
                sx={{ color: "#9e9e9e", textAlign: "center", mt: 4 }}
              >
                {t("no_announcements")}
              </Typography>
            ) : (
              announcements.slice(0, 3).map((announcement, index) => (
                <Box
                  key={announcement.id}
                  sx={{
                    display: "flex",
                    marginBottom: 2,
                    paddingBottom: 2,
                    borderBottom:
                      index !== announcements.length - 1
                        ? "1px solid #f0f0f0"
                        : "none",
                  }}
                >
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      marginRight: 1,
                      backgroundColor: "#e0e0e0",
                    }}
                    src={announcement.creator.imageURL}
                  >
                    {announcement.creator.name.charAt(0).toUpperCase()}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: 0.5,
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: "medium",
                          fontSize: "13px",
                          color: "#424242",
                          marginRight: 1,
                        }}
                      >
                        {announcement.creator.name}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: "#9e9e9e",
                          fontSize: "11px",
                        }}
                      >
                        {formatTimeAgo(announcement.createdAt)}
                      </Typography>
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: "12px",
                        color: "#616161",
                        lineHeight: 1.4,
                      }}
                    >
                      {announcement.content}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        fontSize: "10px",
                        color: "#9e9e9e",
                        fontWeight: "medium",
                        mt: 0.5,
                        display: "block",
                      }}
                    >
                      {announcement.course.name} ({announcement.course.code})
                    </Typography>
                  </Box>
                </Box>
              ))
            )}
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
