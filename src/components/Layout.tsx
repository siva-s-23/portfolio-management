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
import {
  Home as HomeIcon,
  Business as BusinessIcon,
  Science as ScienceIcon,
  Chat as SlackIcon,
  PersonAdd as PersonAddIcon,
  CardGiftcard as GiftIcon,
  Person as PersonIcon,
  KeyboardArrowDown as ArrowDownIcon,
} from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";

const drawerWidth = 280;

const navigationItems = [
  { text: "Home", icon: <HomeIcon />, path: "/" },
  { text: "Portfolios", icon: <BusinessIcon />, path: "/portfolios" },
  { text: "Experimentals", icon: <ScienceIcon />, path: "/experimentals" },
  { text: "Slack Archives", icon: <SlackIcon />, path: "/slack" },
  { text: "Refer a friend", icon: <PersonAddIcon />, path: "/refer" },
  { text: "Gift a subscription", icon: <GiftIcon />, path: "/gift" },
  { text: "Account", icon: <PersonIcon />, path: "/account" },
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
            backgroundColor: "#F5F5F5",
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
        <List sx={{ px: 2, py: 1 }}>
          {navigationItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: 1,
                  mb: 0.5,
                  backgroundColor:
                    location.pathname === item.path ? "#EEEEEE" : "transparent",
                  "&:hover": {
                    backgroundColor: "#EEEEEE",
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: "#333333" }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontSize: "0.9rem",
                    color: "#333333",
                    fontWeight: location.pathname === item.path ? 600 : 400,
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        {/* User Info Section */}
        <Box sx={{ mt: "auto", p: 2 }}>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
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
            <ArrowDownIcon sx={{ fontSize: 16, color: "#333333" }} />
          </Box>
          <Typography
            variant="body2"
            sx={{ color: "#333333", fontWeight: 500, mb: 0.5 }}
          >
            CMP1Y
          </Typography>
          <Typography variant="caption" sx={{ color: "#616161" }}>
            Valid till Apr 19, 2025
          </Typography>
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          backgroundColor: "#FFFFFF",
          minHeight: "100vh",
          p: 3,
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
