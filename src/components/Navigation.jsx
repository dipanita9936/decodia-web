import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { setCurrentPage, closeMenu } from "../store/navSlice";
import LogoImage from "../images/decodia-logo.png";
import {
  AppBar,
  Toolbar,
  Button,
  Container,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  useTheme,
  Box,
  alpha,
  Chip,
  Menu,
  MenuItem,
  Fade,
  Typography,
  Avatar,
  Badge,
  Popover,
  TextField,
  Snackbar,
  Alert,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SparklesIcon from "@mui/icons-material/AutoAwesome";
import PhoneIcon from "@mui/icons-material/Phone";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import "../css/Navigation.css";

const Navigation = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { menuItems } = useSelector((state) => state.navigation);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));

  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [moreAnchorEl, setMoreAnchorEl] = useState(null);
  const [visibleMenuItems, setVisibleMenuItems] = useState([]);
  const [hiddenMenuItems, setHiddenMenuItems] = useState([]);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [consultationAnchorEl, setConsultationAnchorEl] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  /** ================= ENHANCED BRAND KIT COLORS ================= */
  const colors = {
    charcoalGrey: "#232933ff",
    charcoalMedium: "#2d3748",
    charcoalLight: "#4a5568",
    terracotta: "#e53e3e",
    terracottaLight: "#fc8181",
    terracottaDark: "#c53030",
    softOlive: "#9ae6b4",
    softOliveLight: "#c6f6d5",
    softOliveDark: "#68d391",
    warmBeige: "#f7fafc",
    offWhite: "#edf2f7",
    pureWhite: "#ffffff",
    gold: "#d69e2e",
    lightGold: "#ecc94b",
  };

  /** ================= FONTS ================= */
  const fonts = {
    header: "'Playfair Display', serif",
    body: "'Montserrat', sans-serif",
    mono: "'JetBrains Mono', monospace",
  };

  /** ================= SCROLL EFFECT ================= */
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrolled]);

  /** ================= RESPONSIVE MENU ITEMS ================= */
  useEffect(() => {
    if (isLargeScreen) {
      setVisibleMenuItems(menuItems.slice(0, 6));
      setHiddenMenuItems(menuItems.slice(6));
    } else {
      setVisibleMenuItems(menuItems.slice(0, 5));
      setHiddenMenuItems(menuItems.slice(5));
    }
  }, [menuItems, isLargeScreen]);

  /** ================= NAVIGATION ================= */
  const handleNavigation = (path, label) => {
    navigate(path);
    dispatch(setCurrentPage(label));
    dispatch(closeMenu());
    setDrawerOpen(false);
    setMoreAnchorEl(null);
  };

  const handleMoreClick = (event) => {
    setMoreAnchorEl(event.currentTarget);
  };

  const handleMoreClose = () => {
    setMoreAnchorEl(null);
  };

  const handleConsultationOpen = (event) => {
    setConsultationAnchorEl(event.currentTarget);
  };

  const handleConsultationClose = () => {
    setConsultationAnchorEl(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSnackbarOpen(true);
    setFormData({ name: "", email: "", phone: "" });
    handleConsultationClose();
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const consultationOpen = Boolean(consultationAnchorEl);

  /** ================= DESKTOP MENU ITEM ================= */
  const DesktopMenuItem = ({ item, isNew = false }) => (
    <Box
      key={item.id}
      sx={{
        position: "relative",
        "&:hover .menu-highlight": {
          width: "100%",
          opacity: 1,
        },
      }}
      onMouseEnter={() => setHoveredItem(item.id)}
      onMouseLeave={() => setHoveredItem(null)}
    >
      <Button
        onClick={() => handleNavigation(item.path, item.label)}
        sx={{
          position: "relative",
          fontFamily: fonts.body,
          fontSize: "0.9rem",
          fontWeight: location.pathname === item.path ? 700 : 500,
          textTransform: "none",
          color: colors.pureWhite,
          padding: "6px 16px",
          minWidth: "auto",
          whiteSpace: "nowrap",
          borderRadius: "6px",
          letterSpacing: "0.2px",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          background:
            location.pathname === item.path
              ? `linear-gradient(135deg, ${alpha(
                colors.terracotta,
                0.2
              )} 0%, ${alpha(colors.terracotta, 0.1)} 100%)`
              : "transparent",
          border:
            location.pathname === item.path
              ? `1px solid ${alpha(colors.terracotta, 0.4)}`
              : "1px solid transparent",
          "&:hover": {
            color: colors.terracottaLight,
            transform: "translateY(-1px)",
            background: `linear-gradient(135deg, ${alpha(
              colors.terracotta,
              0.15
            )} 0%, ${alpha(colors.terracotta, 0.05)} 100%)`,
            boxShadow: `0 4px 12px ${alpha(colors.terracotta, 0.2)}`,
            border: `1px solid ${alpha(colors.terracotta, 0.3)}`,
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            position: "relative",
            zIndex: 2,
          }}
        >
          <Box
            sx={{
              width: "4px",
              height: "4px",
              borderRadius: "50%",
              backgroundColor:
                location.pathname === item.path
                  ? colors.terracotta
                  : alpha(colors.pureWhite, 0.5),
              transition: "all 0.3s ease",
            }}
          />
          {item.label}
          {isNew && (
            <Badge
              badgeContent="NEW"
              color="error"
              sx={{
                "& .MuiBadge-badge": {
                  fontSize: "0.55rem",
                  fontWeight: 700,
                  padding: "0 4px",
                  backgroundColor: colors.terracotta,
                  color: colors.pureWhite,
                  fontFamily: fonts.body,
                  borderRadius: "8px",
                  boxShadow: `0 1px 5px ${alpha(colors.terracotta, 0.5)}`,
                },
              }}
            />
          )}
        </Box>
      </Button>
      <Box
        className="menu-highlight"
        sx={{
          position: "absolute",
          bottom: "0px",
          left: "50%",
          transform: "translateX(-50%)",
          width: hoveredItem === item.id ? "60%" : "0%",
          height: "2px",
          background: `linear-gradient(90deg, transparent, ${colors.terracotta}, transparent)`,
          borderRadius: "1px",
          opacity: hoveredItem === item.id ? 1 : 0,
          transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          filter: "blur(0.5px)",
        }}
      />
    </Box>
  );

  /** ================= DESKTOP MENU ================= */
  const desktopMenu = (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        flex: 1,
        gap: "3px",
        marginLeft: "auto", // This pushes everything to the right
      }}
    >
      {visibleMenuItems.map((item) => (
        <DesktopMenuItem
          key={item.id}
          item={item}
          isNew={item.id === 5 || item.id === 7}
        />
      ))}

      {/* More Menu (if items are hidden) */}
      {hiddenMenuItems.length > 0 && (
        <Box sx={{ position: "relative" }}>
          <Button
            onClick={handleMoreClick}
            sx={{
              fontFamily: fonts.body,
              fontSize: "0.9rem",
              fontWeight: 600,
              height: 35,
              textTransform: "none",
              color: colors.pureWhite,
              padding: "6px 16px",
              minWidth: "auto",
              borderRadius: "6px",
              letterSpacing: "0.2px",
              transition: "all 0.3s ease",
              background: moreAnchorEl
                ? alpha(colors.terracotta, 0.15)
                : "transparent",
              border: `1px solid ${alpha(colors.pureWhite, 0.1)}`,
              "&:hover": {
                color: colors.terracottaLight,
                backgroundColor: alpha(colors.terracotta, 0.1),
                borderColor: alpha(colors.terracotta, 0.4),
                transform: "translateY(-1px)",
                boxShadow: `0 4px 12px ${alpha(colors.terracotta, 0.15)}`,
              },
            }}
          >
            More
            <ExpandMoreIcon
              sx={{
                fontSize: 18,
                ml: 0.25,
                transition: "transform 0.3s",
                transform: moreAnchorEl ? "rotate(180deg)" : "rotate(0)",
              }}
            />
          </Button>

          <Menu
            anchorEl={moreAnchorEl}
            open={Boolean(moreAnchorEl)}
            onClose={handleMoreClose}
            TransitionComponent={Fade}
            PaperProps={{
              sx: {
                mt: 1,
                borderRadius: "12px",
                boxShadow: `0 12px 40px ${alpha(colors.charcoalGrey, 0.8)}`,
                minWidth: "240px",
                border: `1px solid ${alpha(colors.charcoalMedium, 0.5)}`,
                backdropFilter: "blur(20px)",
                background: alpha(colors.charcoalMedium, 0.95),
                overflow: "hidden",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background: `linear-gradient(90deg, ${colors.terracotta}, ${colors.softOlive})`,
                  zIndex: 1,
                },
              },
            }}
          >
            {hiddenMenuItems.map((item) => (
              <MenuItem
                key={item.id}
                onClick={() => handleNavigation(item.path, item.label)}
                sx={{
                  fontFamily: fonts.body,
                  fontSize: "0.9rem",
                  fontWeight: location.pathname === item.path ? 700 : 500,
                  color:
                    location.pathname === item.path
                      ? colors.terracottaLight
                      : colors.pureWhite,
                  padding: "10px 15px",
                  margin: "4px 12px",
                  borderRadius: "8px",
                  transition: "all 0.3s ease",
                  position: "relative",
                  overflow: "hidden",
                  "&:hover": {
                    backgroundColor: alpha(colors.terracotta, 0.15),
                    transform: "translateX(4px)",
                    color: colors.terracottaLight,
                    "& .menu-item-arrow": {
                      opacity: 1,
                      transform: "translateX(0)",
                    },
                  },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    width: "100%",
                  }}
                >
                  <SparklesIcon
                    sx={{
                      fontSize: 16,
                      color: colors.terracotta,
                      opacity: 0.8,
                    }}
                  />
                  <Typography
                    sx={{
                      flex: 1,
                      fontFamily: fonts.body,
                      fontSize: "0.9rem",
                      fontWeight: location.pathname === item.path ? 600 : 500,
                    }}
                  >
                    {item.label}
                  </Typography>
                  <ArrowOutwardIcon
                    className="menu-item-arrow"
                    sx={{
                      fontSize: 14,
                      color: colors.terracottaLight,
                      opacity: 0,
                      transform: "translateX(-8px)",
                      transition: "all 0.3s ease",
                    }}
                  />
                </Box>
              </MenuItem>
            ))}
          </Menu>
        </Box>
      )}
      <Button
        onClick={handleConsultationOpen}
        variant="contained"
        startIcon={<SparklesIcon sx={{ fontSize: 16 }} />}
        sx={{
          fontFamily: fonts.body,
          fontWeight: 700,
          height: 35,
          fontSize: "0.9rem",
          textTransform: "none",
          letterSpacing: "0.2px",
          padding: "8px 20px",
          borderRadius: "8px",
          backgroundColor: colors.terracotta,
          color: colors.pureWhite,
          boxShadow: `0 4px 15px ${alpha(colors.terracotta, 0.3)}`,
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          ml: 1,
          "&:hover": {
            backgroundColor: colors.terracottaDark,
            boxShadow: `0 6px 20px ${alpha(colors.terracotta, 0.5)}`,
            transform: "translateY(-1px)",
          },
        }}
      >
        Free Consultation
      </Button>
    </Box>
  );

  const mobileMenu = (
    <>
      <IconButton
        onClick={() => setDrawerOpen(true)}
        sx={{
          color: colors.pureWhite,
          padding: "8px",
          borderRadius: "6px",
          transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          background: alpha(colors.charcoalLight, 0.5),
          border: `1px solid ${alpha(colors.pureWhite, 0.1)}`,
          backdropFilter: "blur(10px)",
          "&:hover": {
            backgroundColor: alpha(colors.terracotta, 0.2),
            borderColor: alpha(colors.terracotta, 0.5),
            transform: "rotate(90deg) scale(1.05)",
            boxShadow: `0 0 15px ${alpha(colors.terracotta, 0.3)}`,
          },
        }}
      >
        <MenuIcon />
      </IconButton>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: { xs: "100%", sm: 380 },
            background: `linear-gradient(135deg, ${colors.charcoalGrey} 0%, ${colors.charcoalMedium} 100%)`,
            color: colors.pureWhite,
            fontFamily: fonts.body,
            boxShadow: `-20px 0 60px ${alpha(colors.charcoalGrey, 0.8)}`,
          },
        }}
      >
        <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
          <Box
            sx={{
              p: 3,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: `1px solid ${alpha(colors.charcoalLight, 0.2)}`,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                cursor: "pointer",
              }}
              onClick={() => handleNavigation("/", "Home")}
            >
              <Avatar
                src={LogoImage}
                alt="DECODIA"
                sx={{
                  width: 80,
                  height: 70,
                  border: `2px solid ${alpha(colors.terracotta, 0.5)}`,
                }}
              />
            </Box>
            <IconButton
              onClick={() => setDrawerOpen(false)}
              sx={{
                color: colors.pureWhite,
                backgroundColor: alpha(colors.charcoalLight, 0.3),
                padding: "6px",
                "&:hover": {
                  color: colors.terracottaLight,
                  backgroundColor: alpha(colors.terracotta, 0.2),
                  transform: "rotate(90deg)",
                },
              }}
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box
            sx={{
              p: 2,
              borderTop: `1px solid ${alpha(colors.charcoalLight, 0.2)}`,
              background: `linear-gradient(135deg, ${alpha(
                colors.terracotta,
                0.1
              )} 0%, ${alpha(colors.charcoalMedium, 0.8)} 100%)`,
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontFamily: fonts.header,
                fontWeight: 700,
                color: colors.pureWhite,
                mb: 0.5,
                fontSize: "1.1rem",
              }}
            >
              Start Your Design Journey
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: alpha(colors.pureWhite, 0.8),
                mb: 2,
                fontFamily: fonts.body,
                fontSize: "0.85rem",
              }}
            >
              Get a personalized consultation with our design experts
            </Typography>
            <Button
              variant="contained"
              fullWidth
              onClick={() => {
                setDrawerOpen(false);
                handleConsultationOpen({ currentTarget: document.body });
              }}
              endIcon={<ArrowOutwardIcon />}
              sx={{
                fontFamily: fonts.body,
                fontWeight: 700,
                fontSize: "0.9rem",
                padding: "12px",
                borderRadius: "8px",
                backgroundColor: colors.terracotta,
                color: colors.pureWhite,
                boxShadow: `0 4px 15px ${alpha(colors.terracotta, 0.4)}`,
                "&:hover": {
                  backgroundColor: colors.terracottaDark,
                  boxShadow: `0 6px 20px ${alpha(colors.terracotta, 0.6)}`,
                  transform: "translateY(-1px)",
                },
                transition: "all 0.3s ease",
                mb: 1.5,
              }}
            >
              Book Free Consultation
            </Button>
            <Typography
              variant="caption"
              sx={{
                display: "block",
                textAlign: "center",
                mt: 1,
                color: alpha(colors.pureWhite, 0.6),
                fontFamily: fonts.body,
                fontSize: "0.7rem",
              }}
            >
              Premium service with 100% satisfaction guarantee
            </Typography>
          </Box>
        </Box>
      </Drawer>
    </>
  );

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: scrolled
            ? alpha(colors.charcoalGrey, 0.95)
            : "transparent",
          borderBottom: `1px solid ${alpha(
            scrolled ? colors.charcoalLight : colors.charcoalMedium,
            0.3
          )}`,
          zIndex: 1300,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            sx={{
              minHeight: { xs: 60, md: scrolled ? 70 : 80 },
              padding: { xs: "0 16px", md: "0 32px" },
              transition: "all 0.4s ease",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
            }}
          >
            {/* LOGO - LEFT SIDE */}
            <Box
              sx={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                flexShrink: 0,
                marginRight: "auto", // Pushes everything else to the right
                "&:hover": {
                  transform: "scale(1.03)",
                },
              }}
              onClick={() => handleNavigation("/", "Home")}
            >
              <img
                src={LogoImage}
                alt="DECODIA"
                style={{
                  height: scrolled
                    ? isMobile
                      ? 50
                      : 65
                    : isMobile
                      ? 50
                      : 65,
                  width: "auto",
                  transition: "height 0.4s ease",
                  filter: `drop-shadow(0 3px 15px ${alpha(
                    colors.terracotta,
                    0.4
                  )})`,
                }}
                onError={(e) => {
                  console.error("Logo failed to load:", e);
                  e.target.style.display = "none";
                }}
              />
            </Box>

            {/* MENU - RIGHT SIDE */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                marginLeft: "auto", // Ensures it stays on the right
              }}
            >
              {!isMobile ? desktopMenu : mobileMenu}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      <Popover
        open={consultationOpen}
        anchorEl={consultationAnchorEl}
        onClose={handleConsultationClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        sx={{
          "& .MuiPopover-paper": {
            borderRadius: "16px",
            background: `linear-gradient(135deg, ${colors.charcoalGrey} 0%, ${colors.charcoalMedium} 100%)`,
            border: `1px solid ${alpha(colors.charcoalLight, 0.3)}`,
            boxShadow: `0 20px 50px ${alpha(colors.charcoalGrey, 0.8)}`,
            overflow: "hidden",
            width: "360px",
            maxWidth: "90vw",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "4px",
              background: `linear-gradient(90deg, ${colors.terracotta}, ${colors.softOlive})`,
              zIndex: 1,
            },
          },
        }}
      >
        <Box sx={{ padding: "24px 20px" }}>
          {/* Header */}
          <Box sx={{ textAlign: "center", mb: 2 }}>
            <SparklesIcon
              sx={{
                fontSize: 32,
                color: colors.terracotta,
                mb: 1,
              }}
            />
            <Typography
              sx={{
                fontFamily: fonts.header,
                fontWeight: 700,
                color: colors.pureWhite,
                fontSize: "1.5rem",
                lineHeight: 1.2,
                mb: 0.5,
              }}
            >
              Free Consultation
            </Typography>
            <Typography
              sx={{
                fontFamily: fonts.body,
                color: alpha(colors.pureWhite, 0.8),
                fontSize: "0.85rem",
              }}
            >
              Let's discuss your project in detail
            </Typography>
          </Box>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {/* Name Field */}
              <Box sx={{ position: "relative" }}>
                <PersonIcon
                  sx={{
                    position: "absolute",
                    left: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: alpha(colors.pureWhite, 0.7),
                    zIndex: 1,
                    fontSize: "1rem",
                  }}
                />
                <TextField
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your Full Name"
                  required
                  fullWidth
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      fontFamily: fonts.body,
                      color: colors.pureWhite,
                      paddingLeft: "42px",
                      paddingRight: "12px",
                      paddingTop: "10px",
                      paddingBottom: "10px",
                      borderRadius: "10px",
                      backgroundColor: alpha(colors.charcoalLight, 0.2),
                      border: `1px solid ${alpha(colors.charcoalLight, 0.3)}`,
                      "&:hover": {
                        borderColor: alpha(colors.terracotta, 0.5),
                      },
                      "&.Mui-focused": {
                        borderColor: colors.terracotta,
                        boxShadow: `0 0 0 2px ${alpha(colors.terracotta, 0.2)}`,
                      },
                      "& fieldset": {
                        border: "none",
                      },
                      "& input": {
                        padding: 0,
                        fontSize: "0.9rem",
                      },
                    },
                  }}
                />
              </Box>

              {/* Email Field */}
              <Box sx={{ position: "relative" }}>
                <EmailIcon
                  sx={{
                    position: "absolute",
                    left: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: alpha(colors.pureWhite, 0.7),
                    zIndex: 1,
                    fontSize: "1rem",
                  }}
                />
                <TextField
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Your Email Address"
                  required
                  fullWidth
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      fontFamily: fonts.body,
                      color: colors.pureWhite,
                      paddingLeft: "42px",
                      paddingRight: "12px",
                      paddingTop: "10px",
                      paddingBottom: "10px",
                      borderRadius: "10px",
                      backgroundColor: alpha(colors.charcoalLight, 0.2),
                      border: `1px solid ${alpha(colors.charcoalLight, 0.3)}`,
                      "&:hover": {
                        borderColor: alpha(colors.terracotta, 0.5),
                      },
                      "&.Mui-focused": {
                        borderColor: colors.terracotta,
                        boxShadow: `0 0 0 2px ${alpha(colors.terracotta, 0.2)}`,
                      },
                      "& fieldset": {
                        border: "none",
                      },
                      "& input": {
                        padding: 0,
                        fontSize: "0.9rem",
                      },
                    },
                  }}
                />
              </Box>

              {/* Phone Field */}
              <Box sx={{ position: "relative" }}>
                <PhoneIcon
                  sx={{
                    position: "absolute",
                    left: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: alpha(colors.pureWhite, 0.7),
                    zIndex: 1,
                    fontSize: "1rem",
                  }}
                />
                <TextField
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Your Phone Number"
                  required
                  fullWidth
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      fontFamily: fonts.body,
                      color: colors.pureWhite,
                      paddingLeft: "42px",
                      paddingRight: "12px",
                      paddingTop: "10px",
                      paddingBottom: "10px",
                      borderRadius: "10px",
                      backgroundColor: alpha(colors.charcoalLight, 0.2),
                      border: `1px solid ${alpha(colors.charcoalLight, 0.3)}`,
                      "&:hover": {
                        borderColor: alpha(colors.terracotta, 0.5),
                      },
                      "&.Mui-focused": {
                        borderColor: colors.terracotta,
                        boxShadow: `0 0 0 2px ${alpha(colors.terracotta, 0.2)}`,
                      },
                      "& fieldset": {
                        border: "none",
                      },
                      "& input": {
                        padding: 0,
                        fontSize: "0.9rem",
                      },
                    },
                  }}
                />
              </Box>

              {/* Note */}
              <Typography
                variant="caption"
                sx={{
                  color: alpha(colors.pureWhite, 0.6),
                  fontFamily: fonts.body,
                  fontSize: "0.75rem",
                  textAlign: "center",
                  mt: 0.5,
                }}
              >
                We'll contact you within 24 hours to schedule
              </Typography>
              <Button
                type="submit"
                variant="contained"
                fullWidth
                endIcon={<ArrowOutwardIcon />}
                sx={{
                  fontFamily: fonts.body,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.4px",
                  borderRadius: "10px",
                  padding: "12px",
                  backgroundColor: colors.terracotta,
                  color: colors.pureWhite,
                  boxShadow: `0 4px 15px ${alpha(colors.terracotta, 0.4)}`,
                  "&:hover": {
                    backgroundColor: colors.terracottaDark,
                    boxShadow: `0 6px 20px ${alpha(colors.terracotta, 0.6)}`,
                    transform: "translateY(-1px)",
                  },
                  transition: "all 0.3s ease",
                  mt: 0.5,
                }}
              >
                Get Free Consultation
              </Button>
            </Box>
          </form>
        </Box>
      </Popover>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity="success"
          sx={{
            fontFamily: fonts.body,
            backgroundColor: colors.softOliveDark,
            color: colors.charcoalGrey,
            fontWeight: 600,
            borderRadius: "10px",
            boxShadow: `0 8px 24px ${alpha(colors.charcoalGrey, 0.3)}`,
            "& .MuiAlert-icon": {
              color: colors.charcoalGrey,
            },
          }}
        >
          Thank you! We'll contact you shortly to schedule your free
          consultation.
        </Alert>
      </Snackbar>

      <Box
        sx={{
          height: { xs: 60, md: 80 },
          transition: "height 0.4s ease",
        }}
      />
    </>
  );
};

export default Navigation;