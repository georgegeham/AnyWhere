import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Link,
  Container,
  CircularProgress,
  Alert,
} from "@mui/material";
import { QuestionMark } from "@mui/icons-material";
import { useSelector } from "react-redux";
import type { RootState } from "../Store/store";
import { getQuizStatus, formatDueDate } from "../utils/helper";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";

export default function QuizzCard() {
  const { quizzes, loading, error } = useSelector(
    (state: RootState) => state.quizzes
  );

  const { t, i18n } = useTranslation();
  useEffect(() => {
    document.dir = i18n.language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);
  if (loading) {
    return (
      <Container>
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
      <Container>
        <Card sx={{ height: "400px" }}>
          <CardContent>
            <Alert severity="error">{error}</Alert>
          </CardContent>
        </Card>
      </Container>
    );
  }

  const dueQuizzes = quizzes
    .filter((quiz) => {
      const status = quiz.status || getQuizStatus(quiz.dueDate);
      return status !== "completed";
    })
    .slice(0, 2);

  return (
    <Container>
      <Card
        sx={{
          height: "100%",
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
              {t("quizzes")}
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
              marginBottom: 3,
            }}
          >
            {t("lets_finish")}
          </Typography>

          <Box>
            {dueQuizzes.length === 0 ? (
              <Typography
                variant="body2"
                sx={{ color: "#9e9e9e", textAlign: "center", mt: 4 }}
              >
                {t("no_quizzes")}
              </Typography>
            ) : (
              dueQuizzes.map((quiz, index) => {
                const status = quiz.status || getQuizStatus(quiz.dueDate);
                const isOverdue = status === "overdue";

                return (
                  <Box
                    key={quiz.id}
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      marginBottom: 3,
                      paddingBottom: 2,
                      borderBottom:
                        index !== dueQuizzes.length - 1
                          ? "1px solid #f0f0f0"
                          : "none",
                    }}
                  >
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: "6px",
                        backgroundColor: isOverdue ? "#f44336" : "#4FC3F7",
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: 2,
                        marginTop: 0.5,
                      }}
                    >
                      <QuestionMark sx={{ fontSize: "16px" }} />
                    </Box>

                    <Box sx={{ flex: 1 }}>
                      <Typography
                        variant="body1"
                        sx={{
                          fontWeight: "medium",
                          fontSize: "14px",
                          color: isOverdue ? "#f44336" : "#424242",
                          marginBottom: 0.5,
                        }}
                      >
                        {quiz.title}
                        {isOverdue && (
                          <Typography
                            component="span"
                            sx={{
                              fontSize: "10px",
                              color: "#f44336",
                              fontWeight: "bold",
                              ml: 1,
                            }}
                          >
                            (OVERDUE)
                          </Typography>
                        )}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{
                          color: "#9e9e9e",
                          fontSize: "12px",
                          marginBottom: 0.5,
                        }}
                      >
                        Course: {quiz.course.name}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{
                          color: "#9e9e9e",
                          fontSize: "12px",
                          marginBottom: 1,
                        }}
                      >
                        Code: {quiz.course.code}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{
                          color: isOverdue ? "#f44336" : "#9e9e9e",
                          fontSize: "11px",
                          marginBottom: 2,
                          fontWeight: isOverdue ? "medium" : "normal",
                        }}
                      >
                        Due Date: {formatDueDate(quiz.dueDate)}
                      </Typography>

                      <Button
                        variant="outlined"
                        size="small"
                        sx={{
                          borderColor: isOverdue ? "#f44336" : "#4FC3F7",
                          color: isOverdue ? "#f44336" : "#4FC3F7",
                          fontSize: "11px",
                          textTransform: "none",
                          borderRadius: "4px",
                          paddingX: 2,
                          paddingY: 0.5,
                          "&:hover": {
                            borderColor: isOverdue ? "#f44336" : "#4FC3F7",
                            backgroundColor: isOverdue
                              ? "#f4433610"
                              : "#4FC3F710",
                          },
                        }}
                      >
                        {isOverdue ? "View Quiz" : "Start Quiz"}
                      </Button>
                    </Box>
                  </Box>
                );
              })
            )}
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
