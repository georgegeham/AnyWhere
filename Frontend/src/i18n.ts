import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  lng: "en",
  fallbackLng: "en",
  debug: true,
  resources: {
    en: {
      translation: {
        welcome: "Welcome",
        login_message: "You must log in to view this page.",
        go_login: "Go to Login",
        title: "Coligo",
        Dashboard: "Dashboard",
        Schedule: "Schedule",
        Courses: "Courses",
        GradeBook: "Grade Book",
        Performance: "Performance",
        Announcement: "Announcement",
        profile: "Profile",
        myAccount: "My Account",
        notification: "Notifications",
        message: "Messages",
        exam_time: "Exams Time",
        exam_description:
          "Here we are, Are you ready to fight? Don't worry, we prepared some tips to be ready for your exams",
        quote: '"Nothing happens until something moves" - Albert Einstein',
        get_started: "Get Started",
        announcements: "Announcements",
        view_all: "View All",
        latest_announcements: "Latest Announcements",
        no_announcements: "No announcements available",
        quizzes: "What's due",
        lets_finish: "Let's finish for today's objectives",
        no_quizzes: "No pending quizzes",
      },
    },
  },
});

export default i18n;
