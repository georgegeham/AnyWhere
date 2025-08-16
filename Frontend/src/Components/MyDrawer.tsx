import {
  List,
  ListItem,
  ListItemIcon,
  ListItemButton,
  ListItemText,
  Divider,
  Drawer,
  Toolbar,
  Typography,
} from "@mui/material";
import { Home } from "@mui/icons-material";
import { EventNote } from "@mui/icons-material";
import { MenuBook } from "@mui/icons-material";
import { Grade } from "@mui/icons-material";
import { TrendingUp } from "@mui/icons-material";
import { Campaign } from "@mui/icons-material";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
const drawerWidth = 200;
const icons = [
  <Home />,
  <EventNote />,
  <MenuBook />,
  <Grade />,
  <TrendingUp />,
  <Campaign />,
];
const MyDrawer = ({
  handleDrawer,
  mobileOpen,
}: {
  handleDrawer: () => void;
  mobileOpen: boolean;
}) => {
  const [selectedIndex] = useState(0);

  const { t, i18n } = useTranslation();
  const Categoreies = [
    t("Dashboard"),
    t("Schedule"),
    t("Courses"),
    t("Gradebook"),
    t("Performance"),
    t("Announcement"),
  ];
  useEffect(() => {
    document.dir = i18n.language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);
  return (
    <>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawer}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            background: "linear-gradient(180deg, #1E5F74, #247bc2ff)",
            color: "white",
            paddingBlock: "20px",
          },
        }}
      >
        <Toolbar style={{ marginBottom: "30px", justifyContent: "center" }}>
          <Typography variant="h4">{t(`title`)}</Typography>
        </Toolbar>
        <Divider />
        <List>
          {Categoreies.map((text, index) => (
            <ListItem
              key={text}
              disablePadding
              sx={{
                backgroundColor:
                  index === selectedIndex ? "white" : "transparent",
                color: index === selectedIndex ? "#24c2a8ff" : "white",
                "&:hover": {
                  backgroundColor: "white",
                  color: "#24c2a8ff",
                },
                height: "60px",
                marginBlock: "3px",
                paddingLeft: "10px",
              }}
            >
              <ListItemButton>
                <ListItemIcon
                  sx={{
                    color: "inherit",
                    "&:hover": {
                      color: "#1E5F74",
                    },
                    marginRight: "-5px",
                  }}
                >
                  {icons[index]}
                </ListItemIcon>
                <ListItemText primary={text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          flexShrink: 0,
          width: drawerWidth,

          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            background: "linear-gradient(180deg, #1E5F74, #247bc2ff)",
            color: "white",
            paddingBlock: "20px",
          },
        }}
        open
      >
        <Toolbar style={{ marginBottom: "30px", justifyContent: "center" }}>
          <Typography variant="h4">Coligo</Typography>
        </Toolbar>
        <Divider />
        <List>
          {Categoreies.map((text, index) => (
            <ListItem
              key={text}
              disablePadding
              sx={{
                backgroundColor:
                  index === selectedIndex ? "white" : "transparent",
                color: index === selectedIndex ? "#24c2a8ff" : "white",
                "&:hover": {
                  backgroundColor: "white",
                  color: "#24c2a8ff",
                },
                marginBlock: "5px",
                height: "60px",
                paddingLeft: "10px",
              }}
            >
              <ListItemButton>
                <ListItemIcon
                  sx={{
                    color: "inherit",
                    marginRight: "-5px",
                  }}
                >
                  {icons[index]}
                </ListItemIcon>
                <ListItemText primary={text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
};

export default MyDrawer;
