import React from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Avatar,
  Divider,
} from "@mui/material";
import { HomeOutlined as HomeIcon } from "@mui/icons-material";
import { BusinessOutlined as BusinessIcon } from "@mui/icons-material";
import { ScienceOutlined as ScienceIcon } from "@mui/icons-material";
import { ChatOutlined as SlackIcon } from "@mui/icons-material";
import { PersonAddOutlined as PersonAddIcon } from "@mui/icons-material";
import { CardGiftcardOutlined as GiftIcon } from "@mui/icons-material";
import { PersonOutline as PersonIcon } from "@mui/icons-material";
import { KeyboardArrowDown as ArrowDownIcon } from "@mui/icons-material"; // still the same

import { useNavigate, useLocation } from "react-router-dom";

const drawerWidth = 280;

const navigationItems = [
  { text: "Home", icon: <HomeIcon />, path: "/", disabled: false },
  {
    text: "Portfolios",
    icon: <BusinessIcon />,
    path: "/portfolios",
    disabled: false,
  },
  {
    text: "Experimentals",
    icon: <ScienceIcon />,
    path: "/experimentals",
    disabled: true,
  },
  {
    text: "Slack Archives",
    icon: <SlackIcon />,
    path: "/slack",
    disabled: true,
  },
  {
    text: "Refer a friend",
    icon: <PersonAddIcon />,
    path: "/refer",
    disabled: true,
  },
  {
    text: "Gift a subscription",
    icon: <GiftIcon />,
    path: "/gift",
    disabled: true,
  },
  { text: "Account", icon: <PersonIcon />, path: "/account", disabled: true },
];

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Box sx={{ display: "flex" }}>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#FFFFFF",
          },
        }}
      >
        {/* Logo Section */}
        <Box sx={{ p: 3, backgroundColor: "#FFFFFF" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                backgroundColor: "#1B5E20",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontWeight: "bold",
                fontSize: "1.2rem",
              }}
            >
              C
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{ color: "#333333", fontWeight: 600 }}
              >
                capitalmind
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "#4CAF50", fontWeight: 500 }}
              >
                premium
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Navigation */}
        <List sx={{ p: 0 }}>
          {navigationItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                onClick={() => !item.disabled && navigate(item.path)}
                disabled={item.disabled} // <-- disables click & applies disabled styling
                sx={{
                  borderRadius: 1,
                  backgroundColor:
                    location.pathname === item.path ? "#EEEEEE" : "transparent",
                  "&:hover": {
                    backgroundColor: item.disabled ? "transparent" : "#EEEEEE",
                  },
                  color: item.disabled ? "#BDBDBD" : "#333333", // optional: gray out disabled
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 40,
                    color: item.disabled ? "#5a5757ff" : "#333333",
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontSize: "0.9rem",
                    fontWeight: location.pathname === item.path ? 600 : 400,
                    color: item.disabled ? "#5a5757ff" : "#333333",
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        {/* User Info Section */}
        <Box sx={{ mt: "auto", p: 2 }}>
          <Divider sx={{ mb: 2 }} />

          {/* Top row: Avatar + CMP1Y */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between", // space between avatar and CMP1Y
              mb: 1,
            }}
          >
            <Avatar
              sx={{
                bgcolor: "#1B5E20",
                width: 32,
                height: 32,
                fontSize: "0.8rem",
              }}
            >
              RN
            </Avatar>
            <Box textAlign={"right"}>
              <Typography
                variant="body2"
                sx={{ color: "#333333", fontWeight: 500 }}
              >
                CMP1Y
              </Typography>
              {/* Validity info below */}
              <Typography variant="caption" sx={{ color: "#616161" }}>
                Valid till Apr 19, 2025
              </Typography>
            </Box>
          </Box>
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          backgroundColor: "#FFFFFF",
          minHeight: "100vh",
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
