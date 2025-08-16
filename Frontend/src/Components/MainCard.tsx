import {
  Card,
  CardContent,
  CardMedia,
  Container,
  Typography,
  Button,
  Box,
} from "@mui/material";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function MyCard() {
  const { t, i18n } = useTranslation();
  useEffect(() => {
    document.dir = i18n.language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);
  return (
    <Container>
      <Card
        sx={{
          display: "flex",
          flexDirection: { xs: "column-reverse", md: "row" },
        }}
      >
        <CardContent
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Typography variant="h5" gutterBottom>
            {t("exam_time")}
          </Typography>
          <Typography variant="body2" sx={{ marginBottom: 2 }}>
            {t("exam_description")}
          </Typography>
          <Typography variant="subtitle1">{t("quote")}</Typography>
          <Box sx={{ marginTop: "5px" }}>
            <Button
              variant="contained"
              color="primary"
              sx={{
                borderRadius: 2,
                paddingBlock: "7px",
                paddingInline: { xs: "30px", sm: "50px", md: "70px" },
                fontSize: { xs: "16px", md: "20px" },
                background: "linear-gradient(90deg, #1E5F74, #247bc2ff)",
              }}
            >
              {t("get_started")}
            </Button>
          </Box>
        </CardContent>
        <CardMedia
          component="img"
          sx={{
            width: {
              xs: "100%",
              sm: "200px",
              md: "400px",
            },
            height: {
              xs: "200px",
              sm: "150px",
              md: "auto",
            },
            objectFit: "cover",
          }}
          image="image.png"
          alt="Example"
        />
      </Card>
    </Container>
  );
}
