import React, { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { setCurrentPage } from "../store/navSlice";
import { setActiveProcessStep, toggleFaq } from "../store/homeSlice";

import {
  Container,
  keyframes,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  useMediaQuery,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Modal,
  Fade,
  AppBar,
  Toolbar,
} from "@mui/material";

import { useTheme } from "@mui/material/styles";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";
import CallEndIcon from "@mui/icons-material/CallEnd";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import FullscreenExitIcon from "@mui/icons-material/FullscreenExit";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DownloadIcon from "@mui/icons-material/Download";

import ChatButton from "../components/freeChatComponent/ChatButton";

import LogoImage from "../images/decodia-logo.png";
import Home_decodia from "../vedio/Home_decodia.mp4";

import newProject1 from "../images/newProject/newProject1.png";
import newProject4 from "../images/newProject/newProject4.jpg";
import newProject10 from "../images/newProject/newProject10.png";
import newProject11 from "../images/newProject/newProject11.png";
import newProject12 from "../images/newProject/newProject12.png";
import newProject14 from "../images/newProject/newProject14.png";
import newProject15 from "../images/newProject/newProject15.jpg";

import commercial1 from "../images/commercial/bedroom1 .png";
import commercial2 from "../images/commercial/bedroom10.png";
import commercial3 from "../images/commercial/bedroom11.png";
import commercial5 from "../images/commercial/bedroom2.png";
import commercial6 from "../images/commercial/bedroom3.jpg";

import renovation3 from "../images/renovation/renovation3.jpg";
import renovation4 from "../images/renovation/renovation4.jpg";
import renovation5 from "../images/renovation/renovation5.jpg";
import renovation6 from "../images/renovation/renovation6.jpg";
import renovation7 from "../images/renovation/renovation7.jpg";
import renovation8 from "../images/renovation/renovation8.jpg";
import renovation9 from "../images/renovation/renovation9.jpg";

import residential5 from "../images/residential/residential5.png";
import residential6 from "../images/residential/residential6.png";
import residential10 from "../images/residential/residential10.jpg";
import residential11 from "../images/residential/residential11.png";
import residential12 from "../images/residential/residential12.jpeg";
import residential13 from "../images/residential/residential13.jpg";

import "../css/Home.css";

import line_break from "../images/line_break.jpg";
import capabilities_2_x1 from "../images/capabilities_2_x1.webp";

import ConsultationFormDialog from "./Consultation";

/* =========================
   ANIMATIONS
========================= */

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const shimmerAnimation = keyframes`
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
`;

const slideDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const pulse = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.02);
  }
`;

const underline = keyframes`
  from {
    width: 0;
  }
  to {
    width: 100%;
  }
`;

const pulseAnimation = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.02);
  }
`;

/* =========================
   NAVIGATION COMPONENT
========================= */

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [openForm, setOpenForm] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { menuItems } = useSelector((state) => state.navigation);

  const currentPath = location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const desktopMenu = (
    <Box
      sx={{
        display: "flex",
        gap: 4,
        alignItems: "center",
        animation: `${fadeIn} 0.6s ease-out`,
      }}
    >
      {menuItems.map((item, index) => (
        <Box
          key={item.id}
          sx={{
            animation: `${slideDown} 0.4s ease-out ${index * 0.05}s forwards`,
            opacity: 0,
          }}
        >
          <Button
            component={Link}
            to={item.path}
            onClick={() => dispatch(setCurrentPage(item.label))}
            sx={{
              color: "white",
              textTransform: "none",
              fontWeight: 600,
              fontSize: "0.95rem",
              position: "relative",
              padding: "8px 12px",
              minWidth: "auto",
              borderRadius: "4px",
              transition: "all 0.3s ease",

              "&:hover": {
                color: "#EED688",
                background:
                  "linear-gradient(135deg, rgba(255, 107, 53, 0.1), rgba(238, 214, 136, 0.1))",
                transform: "translateY(-2px)",

                "&::after": {
                  content: '""',
                  position: "absolute",
                  width: "100%",
                  height: "2px",
                  bottom: "0",
                  left: "0",
                  background:
                    "linear-gradient(90deg, #FF6B35, #FF8E53, #EED688)",
                  animation: `${underline} 0.3s ease-out`,
                  borderRadius: "2px",
                },
              },

              ...(currentPath === item.path && {
                color: "#FF6B35",
                fontWeight: 700,
                background:
                  "linear-gradient(135deg, rgba(255, 107, 53, 0.15), rgba(255, 142, 83, 0.1))",

                "&::after": {
                  content: '""',
                  position: "absolute",
                  width: "100%",
                  height: "2px",
                  bottom: "0",
                  left: "0",
                  background:
                    "linear-gradient(90deg, #FF6B35, #FF8E53, #FF6B35)",
                  borderRadius: "2px",
                  animation: `${pulse} 2s infinite`,
                },
              }),
            }}
          >
            {item.label}
          </Button>
        </Box>
      ))}

      <Box
        sx={{
          animation: `${slideDown} 0.4s ease-out 0.3s forwards`,
          opacity: 0,
          ml: 1,
        }}
      >
        <Button
          variant="contained"
          onClick={() => setOpenForm(true)}
          sx={{
            background: "linear-gradient(45deg, #FF6B35 0%, #FF8E53 100%)",
            backgroundSize: "200% 200%",
            color: "white",
            fontWeight: 700,
            borderRadius: "8px",
            padding: "10px 24px",
            fontSize: "0.95rem",
            textTransform: "none",
            position: "relative",
            overflow: "hidden",
            animation: `${pulseAnimation} 3s infinite`,
            transition: "all 0.3s ease",

            "&:hover": {
              background: "linear-gradient(45deg, #E55A2B 0%, #FF7B42 100%)",
              transform: "translateY(-2px)",
              boxShadow: "0 8px 20px rgba(255, 107, 53, 0.3)",
              animation: `${pulseAnimation} 1.5s infinite`,

              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: "-100%",
                width: "100%",
                height: "100%",
                background:
                  "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)",
                animation: `${shimmerAnimation} 1.5s ease-out`,
              },
            },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <ChatBubbleIcon sx={{ fontSize: 18 }} />
            Free Consultation
          </Box>
        </Button>

        <ConsultationFormDialog
          open={openForm}
          onClose={() => setOpenForm(false)}
        />
      </Box>
    </Box>
  );

  const mobileMenu = (
    <>
      <IconButton
        aria-label="Open navigation menu"
        onClick={() => setDrawerOpen(true)}
        sx={{
          color: "white",
          animation: `${fadeIn} 0.5s ease-out`,
          transition: "transform 0.3s ease",

          "&:hover": {
            transform: "rotate(90deg)",
          },
        }}
      >
        <MenuIcon />
      </IconButton>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{
          "& .MuiDrawer-paper": {
            width: 280,
            background: "linear-gradient(135deg, #0F0F0F 0%, #1a1a1a 100%)",
            color: "white",
            animation: `${fadeIn} 0.3s ease-out`,
          },
        }}
      >
        <Box sx={{ p: 3 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <img
              src={LogoImage}
              alt="Decodia Design Studio interior design logo"
              style={{ height: 50, width: "auto" }}
            />

            <IconButton
              aria-label="Close navigation menu"
              onClick={() => setDrawerOpen(false)}
              sx={{
                color: "white",
                transition: "transform 0.3s ease",

                "&:hover": {
                  transform: "rotate(90deg)",
                },
              }}
            >
              <CloseIcon />
            </IconButton>
          </Box>

          <List>
            {menuItems.map((item, index) => (
              <ListItemButton
                key={item.id}
                component={Link}
                to={item.path}
                onClick={() => {
                  dispatch(setCurrentPage(item.label));
                  setDrawerOpen(false);
                }}
                sx={{
                  py: 2,
                  mb: 1,
                  borderRadius: "4px",

                  backgroundColor:
                    currentPath === item.path
                      ? "rgba(255, 107, 53, 0.1)"
                      : "transparent",

                  animation: `${fadeIn} 0.3s ease-out ${index * 0.05}s forwards`,
                  opacity: 0,
                  transition: "all 0.3s ease",

                  "&:hover": {
                    backgroundColor: "rgba(255, 107, 53, 0.05)",
                    paddingLeft: "20px",
                  },
                }}
              >
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: 600,
                    color:
                      currentPath === item.path ? "#FF6B35" : "white",
                  }}
                />
              </ListItemButton>
            ))}
          </List>

          <Box sx={{ mt: 3, p: 2 }}>
            <Button
              variant="contained"
              fullWidth
              onClick={() => setOpenForm(true)}
              sx={{
                background:
                  "linear-gradient(45deg, #FF6B35 30%, #FF8E53 90%)",
                color: "white",
                fontWeight: 600,
                borderRadius: "8px",
                padding: "14px 24px",
                animation: `${pulseAnimation} 3s infinite`,
                transition: "all 0.3s ease",

                "&:hover": {
                  background:
                    "linear-gradient(45deg, #E55A2B 30%, #FF7B42 90%)",
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 15px rgba(255, 107, 53, 0.3)",
                  animation: `${pulseAnimation} 1.5s infinite`,
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1,
                }}
              >
                <ChatBubbleIcon sx={{ fontSize: 18 }} />
                Free Consultation
              </Box>
            </Button>
          </Box>
        </Box>
      </Drawer>

      <ConsultationFormDialog
        open={openForm}
        onClose={() => setOpenForm(false)}
      />
    </>
  );

  return (
    <AppBar
      position="absolute"
      elevation={0}
      sx={{
        background: "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        transition: "all 0.3s ease",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.1)"
          : "none",
        animation: `${fadeIn} 0.6s ease-out`,
      }}
    >
      <Container maxWidth="1400px" sx={{ margin: 0, px: 0, py: 2 }}>
        <Toolbar
          sx={{
            minHeight: 70,
            justifyContent: "space-between",
            width: "100%",
            maxWidth: "1400px",
            margin: "0 auto",
          }}
        >
          <Link
            to="/"
            aria-label="Decodia Design Studio homepage"
            style={{ textDecoration: "none" }}
            onClick={() => dispatch(setCurrentPage("Home"))}
          >
            <Box
              sx={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                transition: "transform 0.3s ease",

                "&:hover": {
                  transform: "scale(1.05)",
                },
              }}
            >
              <img
                src={LogoImage}
                alt="Decodia Design Studio - Interior Designers in Kolkata"
                style={{ height: 60, width: "auto" }}
              />
            </Box>
          </Link>

          {!isMobile ? desktopMenu : mobileMenu}
        </Toolbar>
      </Container>
    </AppBar>
  );
};

/* =========================
   HOME COMPONENT
========================= */

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [openForm, setOpenForm] = useState(false);
  const [selectedBrochure, setSelectedBrochure] = useState(null);

  const videoRef = useRef(null);

  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const {
    hero,
    services,
    processSteps,
    faqs,
    cta,
    expandedFaqs,
  } = useSelector((state) => state.home);

  /* =========================
     GALLERY IMAGES
  ========================= */

  const projectImages = [
    {
      img: newProject1,
      alt: "Modern modular kitchen interior design project in Kolkata",
    },
    {
      img: newProject4,
      alt: "Contemporary master bedroom interior design",
    },
    {
      img: newProject10,
      alt: "Modern living room interior and space planning",
    },
    {
      img: newProject11,
      alt: "Luxury 3BHK home interior design",
    },
    {
      img: newProject12,
      alt: "Budget-friendly residential interior design",
    },
    {
      img: newProject14,
      alt: "Complete turnkey home interior design project",
    },
    {
      img: newProject15,
      alt: "Whole home renovation and interior design",
    },
    {
      img: commercial1,
      alt: "Commercial interior design project",
    },
    {
      img: commercial2,
      alt: "Modern corporate workspace interior",
    },
    {
      img: commercial3,
      alt: "Retail and commercial interior design",
    },
    {
      img: commercial5,
      alt: "Commercial reception and interior design",
    },
    {
      img: commercial6,
      alt: "Commercial bedroom interior design",
    },
    {
      img: residential5,
      alt: "2BHK residential home interior design",
    },
    {
      img: residential6,
      alt: "Modern residential living room design",
    },
    {
      img: residential10,
      alt: "Contemporary dining room interior design",
    },
    {
      img: residential11,
      alt: "Master bedroom furniture and interior design",
    },
    {
      img: residential12,
      alt: "Contemporary modular kitchen interior design",
    },
    {
      img: residential13,
      alt: "Luxury residential interior design project",
    },
    {
      img: renovation3,
      alt: "Home renovation and interior improvement",
    },
    {
      img: renovation4,
      alt: "Room renovation and space planning",
    },
    {
      img: renovation5,
      alt: "Living room renovation project",
    },
    {
      img: renovation6,
      alt: "Kitchen renovation and modular design",
    },
    {
      img: renovation7,
      alt: "Bathroom renovation and interior design",
    },
    {
      img: renovation8,
      alt: "Bedroom renovation and modern interiors",
    },
    {
      img: renovation9,
      alt: "Complete home renovation design project",
    },
  ];

  /* =========================
     BROCHURES / PORTFOLIO
     Each button opens the ConsultationFormDialog.
     After successful submit, the selected PDF opens in a new tab.
  ========================= */
  const brochures = [
    {
      label: "Decodia Residential Brochure 2026_24_11",
      shortLabel: "Residential Brochure 2026",
      file: "/brochures/Decodia_Residential_Brochure_2026.pdf",
    },
    {
      label: "Decodia Portfolio 2026",
      shortLabel: "Portfolio 2026",
      file: "/brochures/Decodia_Portfolio_2026.pdf",
    },
    {
      label: "Decodia Commercial Brochure 2026",
      shortLabel: "Commercial Brochure 2026",
      file: "/brochures/Decodia_Commercial_Brochure_2026.pdf",
    },
  ];

  /* =========================
     INITIALIZATION
  ========================= */

  useEffect(() => {
    dispatch(setCurrentPage("Home"));

    if (videoRef.current) {
      const playPromise = videoRef.current.play();

      if (playPromise !== undefined) {
        playPromise.catch(() => {
          if (videoRef.current) {
            videoRef.current.muted = true;
            videoRef.current.play().catch(() => {});
          }
        });
      }
    }
  }, [dispatch]);

  /* =========================
     FAQ HANDLER
  ========================= */

  const handleFaqToggle = (faqId) => {
    dispatch(toggleFaq(faqId));
  };

  /* =========================
     PROCESS HANDLER
  ========================= */

  const handleProcessStepClick = (index) => {
    dispatch(setActiveProcessStep(index));
  };

  /* =========================
     SERVICE NAVIGATION
  ========================= */

  const handleServiceExplore = (service) => {
    const serviceName = service.title.toLowerCase();

    if (serviceName.includes("commercial")) {
      navigate("/services", {
        state: {
          openCommercialGallery: true,
          serviceName: service.title,
          scrollBehavior: "smooth",
        },
      });
    } else if (serviceName.includes("renovation")) {
      navigate("/services", {
        state: {
          openRenovationGallery: true,
          serviceName: service.title,
          scrollBehavior: "smooth",
        },
      });
    } else if (serviceName.includes("residential")) {
      navigate("/services", {
        state: {
          openResidentialGallery: true,
          serviceName: service.title,
          scrollBehavior: "smooth",
        },
      });
    } else if (
      serviceName.includes("new project") ||
      serviceName.includes("newproject") ||
      serviceName.includes("new construction")
    ) {
      navigate("/services", {
        state: {
          openNewProjectGallery: true,
          serviceName: service.title,
          scrollBehavior: "smooth",
        },
      });
    } else {
      navigate("/services", {
        state: {
          scrollToService: service.id,
          serviceName: service.title,
          scrollBehavior: "smooth",
        },
      });
    }
  };

  /* =========================
     GALLERY CONTROLS
  ========================= */

  const handleNextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === projectImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? projectImages.length - 1 : prevIndex - 1
    );
  };

  /* =========================
     LIGHTBOX KEYBOARD EVENTS
  ========================= */

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;

      if (e.key === "ArrowRight") {
        handleNextImage();
      } else if (e.key === "ArrowLeft") {
        handlePrevImage();
      } else if (e.key === "Escape") {
        setLightboxOpen(false);
        setFullscreen(false);
      } else if (e.key === "f" || e.key === "F") {
        setFullscreen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen]);

  /* =========================
     SEO STRUCTURED DATA
  ========================= */

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "InteriorDesigner",
    "@id": "https://decodia.in/#business",
    name: "Decodia Design Studio",
    url: "https://decodia.in/",
    image: "https://decodia.in/decodia-logo-black.ico",
    telephone: "+91 8100364941",
    priceRange: "Contact for pricing",

    address: {
      "@type": "PostalAddress",
      streetAddress:
        "P S Abacus - 703, 7th Floor, NH12, Action Area IIE, Newtown",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      postalCode: "700161",
      addressCountry: "IN",
    },

    geo: {
      "@type": "GeoCoordinates",
      latitude: 22.6191551,
      longitude: 88.459577,
    },

    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "19:00",
    },

    sameAs: [
      "https://www.facebook.com/decodiadesignstudio",
      "https://www.instagram.com/decodiadesignstudio/",
      "https://www.linkedin.com/company/decodiadesignsstudio/",
    ],

    areaServed: {
      "@type": "City",
      name: "Kolkata",
    },

    knowsAbout: [
      "Residential Interior Design",
      "Turnkey Home Interior Solutions",
      "Modular Kitchen Design",
      "Bedroom Interior Design",
      "Living Room Interior Design",
      "Commercial Interior Design",
      "Home Renovation",
      "2BHK Home Interior Design",
      "3BHK Home Interior Design",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Decodia Design Studio",
    url: "https://decodia.in/",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: (faqs || []).map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  /* =========================
     PAGE JSX
  ========================= */

  return (
    <div className="home-container">
      {/* =========================
          SEO META TAGS
      ========================= */}

      <Helmet>
        <title>
          Decodia Design Studio | Interior Designers in Kolkata
        </title>

        <meta
          name="description"
          content="Transform your home with Decodia Design Studio, Kolkata. Explore turnkey interior design solutions for 2BHK and 3BHK homes, modular kitchens, bedrooms, living rooms and complete home renovations. Book a free consultation."
        />

        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />

        <link rel="canonical" href="https://decodia.in/" />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />

        <meta charSet="utf-8" />

        {/* Open Graph */}

        <meta property="og:type" content="website" />

        <meta
          property="og:title"
          content="Decodia Design Studio | Interior Designers in Kolkata"
        />

        <meta
          property="og:description"
          content="Discover thoughtfully designed home interiors, turnkey solutions, modular kitchens and complete home renovation services by Decodia Design Studio in Kolkata."
        />

        <meta property="og:url" content="https://decodia.in/" />

        <meta
          property="og:image"
          content="https://decodia.in/decodia-logo-black.ico"
        />

        <meta
          property="og:site_name"
          content="Decodia Design Studio"
        />

        <meta property="og:locale" content="en_IN" />

        {/* Twitter */}

        <meta name="twitter:card" content="summary_large_image" />

        <meta
          name="twitter:title"
          content="Decodia Design Studio | Interior Designers in Kolkata"
        />

        <meta
          name="twitter:description"
          content="Turnkey home interior design, modular kitchens and home renovation services in Kolkata."
        />

        <meta
          name="twitter:image"
          content="https://decodia.in/decodia-logo-black.ico"
        />

        {/* Local Business Schema */}

        <script type="application/ld+json">
          {JSON.stringify(businessSchema)}
        </script>

        {/* Website Schema */}
        <script type="application/ld+json">
          {JSON.stringify(websiteSchema)}
        </script>

        {/* FAQ Schema */}

        {faqs?.length > 0 && (
          <script type="application/ld+json">
            {JSON.stringify(faqSchema)}
          </script>
        )}
      </Helmet>

      {/* =========================
          NAVIGATION
      ========================= */}

      <Navigation />

      {/* Existing secondary mobile drawer */}

      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        sx={{
          "& .MuiDrawer-paper": {
            width: 280,
            background:
              "linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)",
          },
        }}
      >
        <Box
          sx={{
            p: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(0,0,0,0.1)",
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontWeight: 700, color: "#1D3557" }}
          >
            Menu
          </Typography>

          <IconButton
            aria-label="Close menu"
            onClick={() => setMobileMenuOpen(false)}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <List>
          {["ABOUT", "PRICES", "FOR BUSINESS", "BLOG", "CONTACT US"].map(
            (text) => {
              const routeMap = {
                ABOUT: "/about",
                PRICES: "/prices",
                "FOR BUSINESS": "/for-business",
                BLOG: "/blog",
                "CONTACT US": "/contact",
              };

              return (
                <ListItemButton
                  key={text}
                  component={Link}
                  to={routeMap[text]}
                  onClick={() => setMobileMenuOpen(false)}
                  sx={{
                    borderBottom: "1px solid rgba(0,0,0,0.05)",

                    "&:hover": {
                      background: "rgba(29, 53, 87, 0.05)",
                    },
                  }}
                >
                  <ListItemText
                    primary={text}
                    primaryTypographyProps={{
                      fontWeight: 600,
                      fontSize: "0.95rem",
                      color: "#5f6f85",
                    }}
                  />
                </ListItemButton>
              );
            }
          )}
        </List>
      </Drawer>

      {/* =========================
          HERO SECTION
      ========================= */}

      <Box
        className="hero-section"
        sx={{
          position: "relative",
          overflow: "hidden",
          minHeight: { xs: "100vh", md: "100vh" },
          display: "flex",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 0,

            "&::after": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: 2,
              background:
                "linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 100%)",
            },
          }}
        >
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="Decodia interior design project showcase"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              zIndex: 1,
            }}
          >
            <source src={Home_decodia} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </Box>

        <Container
          maxWidth="lg"
          className="hero-content"
          sx={{
            position: "relative",
            zIndex: 3,
          }}
        >
          <Grid
            container
            spacing={4}
            sx={{
              textAlign: { xs: "center", md: "left" },
              alignItems: "center",
              justifyContent: "space-between",
              margin: 0,
              padding: 0,
            }}
          >
            <Grid
              item
              xs={12}
              md={6}
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                height: "100%",
                margin: 0,
                padding: 0,
              }}
            >
              <Stack spacing={3}>
                {/* Main visible H1 */}

                <Typography
                  component="h1"
                  variant="h1"
                  sx={{
                    fontSize: {
                      xs: "1.7rem",
                      sm: "2rem",
                      md: "2.8rem",
                      lg: "3.2rem",
                    },
                    color: "white",
                    textShadow: "0 2px 4px rgba(0,0,0,0.3)",
                    fontWeight: 700,
                    lineHeight: 1.3,
                    pt: 8,
                    pb: 0,
                    px: 0,
                    m: 0,
                    textTransform: "uppercase",
                  }}
                >
                  {hero?.title ||
                    "Interior Design Studio in Kolkata for Beautiful Homes"}
                </Typography>

                <Typography
                  component="p"
                  variant="h6"
                  sx={{
                    fontSize: {
                      xs: "1.0rem",
                      sm: "1.1rem",
                      md: "1.2rem",
                      lg: "1.3rem",
                    },
                    color: "rgba(255,255,255,0.9)",
                    lineHeight: 1.6,
                    m: 0,
                    py: 0,
                    fontWeight: 400,
                  }}
                >
                  {hero?.subtitle ||
                    "End-to-end execution for 2BHK, 3BHK full home interior design, modular kitchens and complete home renovation."}
                </Typography>

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  sx={{ mb: 4 }}
                >
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => {
                      setSelectedBrochure(null);
                      setOpenForm(true);
                    }}
                    endIcon={<ArrowForwardIcon />}
                    className="cta-button-primary"
                    sx={{
                      px: { xs: 3, sm: 4 },
                      py: { xs: 1.25, sm: 1.5 },
                      fontSize: {
                        xs: "0.9rem",
                        sm: "1rem",
                        md: "1.1rem",
                      },
                      background:
                        "linear-gradient(45deg, #FF6B35 30%, #FF8E53 90%)",
                      color: "white",
                      fontWeight: 700,
                      borderRadius: "12px",
                      transition: "all 0.3s ease",
                      width: { xs: "100%", sm: "auto" },

                      "&:hover": {
                        background:
                          "linear-gradient(45deg, #E55A2B 30%, #FF7B42 90%)",
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    Book Free Consultation
                  </Button>
                </Stack>

                {/* ✅ Brochure / portfolio buttons that open the
                    existing ConsultationFormDialog and then open the
                    selected PDF in a new tab after successful submit */}
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={{ xs: 1.25, sm: 2 }}
                  useFlexGap
                  flexWrap="wrap"
                  sx={{ mb: 4, mt: -1 }}
                >
                  {brochures.map((brochure) => (
                    <Button
                      key={brochure.label}
                      type="button"
                      variant="outlined"
                      size="medium"
                      onClick={() => {
                        setSelectedBrochure(brochure);
                        setOpenForm(true);
                      }}
                      endIcon={<DownloadIcon sx={{ fontSize: 18 }} />}
                      aria-label={`Request ${brochure.label}`}
                      sx={{
                        color: "white",
                        borderColor: "rgba(255, 255, 255, 0.6)",
                        background: "rgba(255, 255, 255, 0.08)",
                        backdropFilter: "blur(6px)",
                        borderRadius: "10px",
                        fontWeight: 600,
                        fontSize: {
                          xs: "0.8rem",
                          sm: "0.85rem",
                          md: "0.9rem",
                        },
                        textTransform: "none",
                        px: { xs: 2, sm: 2.5 },
                        py: { xs: 0.75, sm: 1 },
                        transition: "all 0.3s ease",
                        width: { xs: "100%", sm: "auto" },

                        "&:hover": {
                          background:
                            "linear-gradient(45deg, #FF6B35 30%, #FF8E53 90%)",
                          borderColor: "#FF6B35",
                          color: "white",
                          transform: "translateY(-2px)",
                          boxShadow:
                            "0 8px 20px rgba(255, 107, 53, 0.35)",
                        },
                      }}
                    >
                      {brochure.shortLabel}
                    </Button>
                  ))}
                </Stack>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* =========================
          SERVICES SECTION
      ========================= */}

      <Box className="services-section">
        <Container maxWidth="xl">
          <Box
            sx={{
              textAlign: "center",
              mb: { xs: 4, sm: 6, md: 8 },
            }}
          >
            <Typography
              component="h2"
              className="section-title"
              variant="h2"
              sx={{
                fontSize: {
                  xs: "1.8rem",
                  sm: "2.5rem",
                  md: "3rem",
                },
                margin: "0px",
                padding: "0px",
              }}
            >
              Our Interior Design Services
            </Typography>

            <Typography
              component="p"
              className="section-subtitle"
              variant="h6"
              color="text.secondary"
              sx={{
                maxWidth: 700,
                mx: "auto",
                fontSize: {
                  xs: "1rem",
                  sm: "1.25rem",
                },
                textAlign: "center",
                px: 0,
                py: "0px",
              }}
            >
              Explore complete home interior design, modular kitchens,
              residential interiors, commercial spaces and renovation
              solutions tailored to your requirements.
            </Typography>
          </Box>

          <Box
            className="services-container"
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
                lg: "repeat(4, 1fr)",
              },
              gap: {
                xs: 3,
                sm: 2,
                md: 3,
              },
              width: "100%",
            }}
          >
            {services?.map((service) => (
              <Box
                className="service-card-wrapper"
                key={service.id}
                sx={{ width: "100%" }}
              >
                <Card
                  className="service-card"
                  sx={{
                    height: "100%",
                    borderRadius: 2,
                  }}
                >
                  <Box className="service-image">
                    <CardMedia
                      component="img"
                      image={service.image}
                      alt={`${service.title} by Decodia Design Studio`}
                      loading="lazy"
                      sx={{
                        height: {
                          xs: 180,
                          sm: 150,
                          md: 160,
                        },
                        width: "100%",
                        objectFit: "cover",
                      }}
                    />

                    <Box
                      className="service-icon"
                      sx={{
                        transform: "scale(0.8)",

                        "& svg": {
                          fontSize: {
                            xs: "1.5rem",
                            sm: "1.75rem",
                          },
                        },
                      }}
                    >
                      {service.icon}
                    </Box>
                  </Box>

                  <CardContent
                    className="service-content"
                    sx={{
                      p: {
                        xs: 2,
                        sm: 2,
                      },
                    }}
                  >
                    <Typography
                      component="h3"
                      variant="h6"
                      fontWeight={700}
                      gutterBottom
                      sx={{
                        fontSize: {
                          xs: "1rem",
                          sm: "0.9375rem",
                          md: "1rem",
                        },
                        mb: 1,
                      }}
                    >
                      {service.title}
                    </Typography>

                    <Typography
                      component="p"
                      color="text.secondary"
                      paragraph
                      sx={{
                        mb: 1.5,
                        fontSize: {
                          xs: "0.875rem",
                          sm: "0.8125rem",
                        },
                        lineHeight: 1.5,
                      }}
                    >
                      {service.description}
                    </Typography>

                    <Box
                      className="service-features"
                      sx={{ mb: 1.5 }}
                    >
                      {service.features?.map((feature, idx) => (
                        <Chip
                          key={idx}
                          className="feature-chip"
                          label={feature}
                          size="small"
                          sx={{
                            background: `rgba(${service.color}, 0.1)`,
                            color: service.color,
                            fontWeight: 500,
                            fontSize: {
                              xs: "0.7rem",
                              sm: "0.65rem",
                            },
                            mr: 0.5,
                            mb: 0.5,
                            height: {
                              xs: 24,
                              sm: 22,
                            },
                            px: 1,
                          }}
                        />
                      ))}
                    </Box>

                    <Button
                      fullWidth
                      variant="outlined"
                      endIcon={
                        <ArrowRightAltIcon
                          sx={{
                            fontSize: {
                              xs: "0.875rem",
                              sm: "1rem",
                            },
                            color: "#E55A2B",
                          }}
                        />
                      }
                      sx={{
                        color: "white",
                        background:
                          "linear-gradient(45deg, #E55A2B 30%, #FF7B42 90%)",
                        borderColor: `rgba(${service.color}, 0.3)`,
                        fontWeight: 600,
                        borderRadius: "12px",
                        fontSize: {
                          xs: "0.875rem",
                          sm: "0.8125rem",
                        },
                        py: {
                          xs: 0.75,
                          sm: 0.5,
                        },
                        minHeight: {
                          xs: 40,
                          sm: 36,
                        },

                        "&:hover": {
                          borderColor: service.color,
                          background: `rgba(${service.color}, 0.05)`,
                        },
                      }}
                      onClick={() => handleServiceExplore(service)}
                    >
                      Explore
                    </Button>
                  </CardContent>
                </Card>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* =========================
          PROCESS SECTION
      ========================= */}

      <Box className="process-section">
        <Container maxWidth="lg">
          <Box
            sx={{
              textAlign: "center",
              mb: {
                xs: 4,
                sm: 6,
              },
            }}
          >
            <Typography
              component="h2"
              className="section-title"
              variant="h2"
              sx={{
                fontSize: {
                  xs: "1.8rem",
                  sm: "2.5rem",
                  md: "3rem",
                },
                margin: "0px",
                padding: "0px",
              }}
            >
              Our 5-Step Interior Design Process
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {processSteps?.map((step, index) => (
              <Grid
                item
                xs={12}
                sm={6}
                md={4}
                lg={2.4}
                key={step.step}
              >
                <Box
                  className={`process-step ${
                    step.active ? "active" : ""
                  }`}
                  onClick={() => handleProcessStepClick(index)}
                >
                  <Box className="step-number">
                    {step.step}
                  </Box>

                  <Typography
                    component="h3"
                    className="step-title"
                    variant="h6"
                    fontWeight={700}
                    gutterBottom
                    sx={{
                      fontSize: {
                        xs: "1rem",
                        sm: "1.1rem",
                        md: "1.25rem",
                      },
                    }}
                  >
                    {step.title}
                  </Typography>

                  <Typography
                    component="p"
                    className="step-description"
                    variant="body2"
                    sx={{
                      fontSize: {
                        xs: "0.875rem",
                        sm: "0.9rem",
                      },
                    }}
                  >
                    {step.description}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* =========================
          INTERIOR DESIGN PROCESS
      ========================= */}

      <Box
        sx={{
          py: {
            xs: 8,
            md: 12,
          },
          bgcolor: "#b77446",
          position: "relative",
          color: "white",
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              textAlign: "center",
              mb: {
                xs: 6,
                sm: 8,
                md: 10,
              },
              px: {
                xs: 2,
                sm: 0,
              },
            }}
          >
            <Typography
              component="h2"
              className="section-title"
              variant="h2"
              sx={{
                fontSize: {
                  xs: "1.8rem",
                  sm: "2.5rem",
                  md: "3rem",
                },
                fontWeight: 600,
                margin: "0px",
                px: 0,
                pt: 0,
                pb: 1,
              }}
            >
              Our Interior Design Process
            </Typography>
          </Box>

          {/* 2D SPACE PLANNING */}

          <Box
            sx={{
              display: "flex",
              flexDirection: {
                xs: "column",
                md: "row",
              },
              alignItems: "center",
              mb: {
                xs: 8,
                md: 12,
              },
              gap: {
                xs: 4,
                md: 8,
              },
            }}
          >
            <Box
              sx={{
                width: {
                  xs: "100%",
                  md: "50%",
                },
                textAlign: {
                  xs: "center",
                  md: "left",
                },
                order: {
                  xs: 1,
                  md: 1,
                },
              }}
            >
              <Typography
                component="h3"
                variant="h3"
                sx={{
                  fontWeight: 700,
                  mb: 3,
                  color: "white",
                  fontSize: {
                    xs: "1.8rem",
                    sm: "2.2rem",
                    md: "2.5rem",
                  },
                  lineHeight: 1.2,
                }}
              >
                Detailed 2D Space Planning
              </Typography>

              <Typography
                component="p"
                variant="body1"
                sx={{
                  color: "white",
                  mb: 2,
                  lineHeight: 1.6,
                  fontSize: {
                    xs: "0.875rem",
                    sm: "0.95rem",
                    md: "1rem",
                  },
                }}
              >
                At this stage, we focus on understanding the structure,
                flow and functionality of your space. Using detailed
                2D layout plans, we define room proportions, wall
                placements, circulation paths and spatial relationships.
              </Typography>
            </Box>

            <Box
              sx={{
                width: {
                  xs: "100%",
                  md: "50%",
                },
                flexShrink: 0,
                order: {
                  xs: 2,
                  md: 2,
                },
              }}
            >
              <Box
                sx={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  height: {
                    xs: 250,
                    sm: 350,
                    md: 400,
                  },
                }}
              >
                <img
                  src={line_break}
                  alt="Professional 2D floor plan and home space planning"
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </Box>
            </Box>
          </Box>

          {/* 3D VISUALIZATION */}

          <Box
            sx={{
              display: "flex",
              flexDirection: {
                xs: "column",
                md: "row",
              },
              alignItems: "center",
              mb: {
                xs: 8,
                md: 12,
              },
              gap: {
                xs: 4,
                md: 8,
              },
            }}
          >
            <Box
              sx={{
                width: {
                  xs: "100%",
                  md: "50%",
                },
                textAlign: {
                  xs: "center",
                  md: "right",
                },
                order: {
                  xs: 1,
                  md: 2,
                },
              }}
            >
              <Typography
                component="h3"
                variant="h3"
                sx={{
                  fontWeight: 700,
                  mb: 3,
                  color: "white",
                  fontSize: {
                    xs: "1.8rem",
                    sm: "2.2rem",
                    md: "2.5rem",
                  },
                  lineHeight: 1.2,
                }}
              >
                Translating Concepts into 3D Visualisation
              </Typography>

              <Typography
                component="p"
                variant="body1"
                sx={{
                  color: "white",
                  mb: 2,
                  lineHeight: 1.6,
                  fontSize: {
                    xs: "0.875rem",
                    sm: "0.95rem",
                    md: "1rem",
                  },
                }}
              >
                Once the layout is finalised, we convert the 2D plan
                into detailed 3D visualisations. This allows you to
                understand how your home interior design will look
                and feel in real life.
              </Typography>
            </Box>

            <Box
              sx={{
                width: {
                  xs: "100%",
                  md: "50%",
                },
                flexShrink: 0,
                order: {
                  xs: 2,
                  md: 1,
                },
              }}
            >
              <Box
                sx={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  height: {
                    xs: 250,
                    sm: 350,
                    md: 400,
                  },
                }}
              >
                <img
                  src={capabilities_2_x1}
                  alt="3D interior visualization and modular kitchen design"
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </Box>
            </Box>
          </Box>

          {/* FURNITURE PLANNING */}

          <Box
            sx={{
              display: "flex",
              flexDirection: {
                xs: "column",
                md: "row",
              },
              alignItems: "center",
              mb: {
                xs: 8,
                md: 12,
              },
              gap: {
                xs: 4,
                md: 8,
              },
            }}
          >
            <Box
              sx={{
                width: {
                  xs: "100%",
                  md: "50%",
                },
                textAlign: {
                  xs: "center",
                  md: "left",
                },
                order: {
                  xs: 1,
                  md: 1,
                },
              }}
            >
              <Typography
                component="h3"
                variant="h3"
                sx={{
                  fontWeight: 700,
                  mb: 3,
                  color: "white",
                  fontSize: {
                    xs: "1.8rem",
                    sm: "2.2rem",
                    md: "2.5rem",
                  },
                  lineHeight: 1.2,
                }}
              >
                Furniture Planning & Material Coordination
              </Typography>

              <Typography
                component="p"
                variant="body1"
                sx={{
                  color: "white",
                  mb: 2,
                  lineHeight: 1.6,
                  fontSize: {
                    xs: "0.875rem",
                    sm: "0.95rem",
                    md: "1rem",
                  },
                }}
              >
                Through immersive 3D views and walkthroughs, we help
                you explore your interiors from different perspectives.
                We coordinate furniture layouts, materials and finishes
                to create a cohesive and functional living space.
              </Typography>
            </Box>

            <Box
              sx={{
                width: {
                  xs: "100%",
                  md: "50%",
                },
                flexShrink: 0,
                order: {
                  xs: 2,
                  md: 2,
                },
              }}
            >
              <Box
                sx={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  height: {
                    xs: 250,
                    sm: 350,
                    md: 400,
                  },
                }}
              >
                <img
                  src={newProject1}
                  alt="Furniture planning and modern bedroom interior design"
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* =========================
          PROJECT GALLERY
      ========================= */}

      <Box
        sx={{
          py: {
            xs: 4,
            sm: 6,
            md: 0,
          },
          bgcolor: "transparent",
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: {
              xs: "50vh",
              sm: "60vh",
              md: "80vh",
            },
            overflow: "hidden",
            cursor: "pointer",
            bgcolor: "black",
          }}
          onClick={() => setLightboxOpen(true)}
        >
          <img
            src={projectImages[currentImageIndex].img}
            alt={projectImages[currentImageIndex].alt}
            loading="lazy"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />

          <IconButton
            aria-label="Previous project image"
            onClick={(e) => {
              e.stopPropagation();
              handlePrevImage();
            }}
            sx={{
              position: "absolute",
              left: {
                xs: 10,
                md: 20,
              },
              top: "50%",
              transform: "translateY(-50%)",
              bgcolor: "rgba(0,0,0,0.5)",
              color: "white",

              "&:hover": {
                bgcolor: "rgba(0,0,0,0.8)",
              },
            }}
          >
            <NavigateBeforeIcon fontSize="large" />
          </IconButton>

          <IconButton
            aria-label="Next project image"
            onClick={(e) => {
              e.stopPropagation();
              handleNextImage();
            }}
            sx={{
              position: "absolute",
              right: {
                xs: 10,
                md: 20,
              },
              top: "50%",
              transform: "translateY(-50%)",
              bgcolor: "rgba(0,0,0,0.5)",
              color: "white",

              "&:hover": {
                bgcolor: "rgba(0,0,0,0.8)",
              },
            }}
          >
            <NavigateNextIcon fontSize="large" />
          </IconButton>

          <Box
            sx={{
              position: "absolute",
              bottom: {
                xs: 10,
                md: 20,
              },
              left: "50%",
              transform: "translateX(-50%)",
              bgcolor: "rgba(0,0,0,0.7)",
              color: "white",
              padding: "4px 12px",
              borderRadius: "20px",
              fontSize: {
                xs: "0.875rem",
                sm: "1rem",
              },
              fontWeight: 500,
            }}
          >
            {currentImageIndex + 1} / {projectImages.length}
          </Box>
        </Box>
      </Box>

      {/* =========================
          GALLERY LIGHTBOX
      ========================= */}

      <Modal
        open={lightboxOpen}
        onClose={() => {
          setLightboxOpen(false);
          setFullscreen(false);
        }}
        closeAfterTransition
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 2,
        }}
      >
        <Fade in={lightboxOpen}>
          <Box
            sx={{
              position: "relative",
              width: fullscreen
                ? "100vw"
                : {
                    xs: "100%",
                    md: "90vw",
                  },
              height: fullscreen
                ? "100vh"
                : {
                    xs: "80vh",
                    md: "85vh",
                  },
              bgcolor: "black",
              overflow: "hidden",
              outline: "none",
            }}
          >
            <img
              src={projectImages[currentImageIndex].img}
              alt={projectImages[currentImageIndex].alt}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />

            <IconButton
              aria-label="Close gallery"
              onClick={() => {
                setLightboxOpen(false);
                setFullscreen(false);
              }}
              sx={{
                position: "absolute",
                top: {
                  xs: 10,
                  md: 20,
                },
                right: {
                  xs: 10,
                  md: 20,
                },
                bgcolor: "rgba(0,0,0,0.5)",
                color: "white",

                "&:hover": {
                  bgcolor: "rgba(0,0,0,0.8)",
                },
              }}
            >
              <CloseIcon fontSize="large" />
            </IconButton>

            <IconButton
              aria-label="Toggle fullscreen"
              onClick={() => setFullscreen(!fullscreen)}
              sx={{
                position: "absolute",
                top: {
                  xs: 10,
                  md: 20,
                },
                right: {
                  xs: 60,
                  md: 80,
                },
                bgcolor: "rgba(0,0,0,0.5)",
                color: "white",

                "&:hover": {
                  bgcolor: "rgba(0,0,0,0.8)",
                },
              }}
            >
              {fullscreen ? (
                <FullscreenExitIcon fontSize="large" />
              ) : (
                <FullscreenIcon fontSize="large" />
              )}
            </IconButton>

            <IconButton
              aria-label="Previous gallery image"
              onClick={handlePrevImage}
              sx={{
                position: "absolute",
                left: {
                  xs: 10,
                  md: 20,
                },
                top: "50%",
                transform: "translateY(-50%)",
                bgcolor: "rgba(0,0,0,0.5)",
                color: "white",

                "&:hover": {
                  bgcolor: "rgba(0,0,0,0.8)",
                },
              }}
            >
              <NavigateBeforeIcon fontSize="large" />
            </IconButton>

            <IconButton
              aria-label="Next gallery image"
              onClick={handleNextImage}
              sx={{
                position: "absolute",
                right: {
                  xs: 10,
                  md: 20,
                },
                top: "50%",
                transform: "translateY(-50%)",
                bgcolor: "rgba(0,0,0,0.5)",
                color: "white",

                "&:hover": {
                  bgcolor: "rgba(0,0,0,0.8)",
                },
              }}
            >
              <NavigateNextIcon fontSize="large" />
            </IconButton>

            <Box
              sx={{
                position: "absolute",
                bottom: {
                  xs: 20,
                  md: 30,
                },
                left: "50%",
                transform: "translateX(-50%)",
                bgcolor: "rgba(0,0,0,0.7)",
                color: "white",
                padding: "8px 16px",
                borderRadius: "20px",
                fontSize: {
                  xs: "1rem",
                  sm: "1.2rem",
                },
                fontWeight: 500,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Typography variant="body1">
                {currentImageIndex + 1} / {projectImages.length}
              </Typography>
            </Box>

            <Box
              sx={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                bgcolor: "rgba(0,0,0,0.7)",
                py: 2,
                px: {
                  xs: 1,
                  md: 2,
                },
                overflowX: "auto",
                display: "flex",
                gap: {
                  xs: 1,
                  md: 2,
                },
                justifyContent: "center",

                "&::-webkit-scrollbar": {
                  height: "6px",
                },

                "&::-webkit-scrollbar-track": {
                  background: "rgba(255,255,255,0.1)",
                },

                "&::-webkit-scrollbar-thumb": {
                  background: "rgba(255,107,53,0.5)",
                  borderRadius: "3px",
                },
              }}
            >
              {projectImages.map((image, index) => (
                <Box
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  sx={{
                    flexShrink: 0,
                    width: {
                      xs: 60,
                      md: 80,
                    },
                    height: {
                      xs: 60,
                      md: 80,
                    },
                    borderRadius: "4px",
                    overflow: "hidden",
                    cursor: "pointer",

                    border:
                      index === currentImageIndex
                        ? "3px solid #FF6B35"
                        : "3px solid transparent",

                    opacity: index === currentImageIndex ? 1 : 0.7,
                    transition: "all 0.3s ease",

                    "&:hover": {
                      opacity: 1,
                      transform: "scale(1.05)",
                    },
                  }}
                >
                  <img
                    src={image.img}
                    alt={`Gallery thumbnail: ${image.alt}`}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </Box>
              ))}
            </Box>
          </Box>
        </Fade>
      </Modal>

      {/* =========================
          FAQ SECTION
      ========================= */}

      <Box
        sx={{
          position: "relative",
          padding: {
            xs: "60px 0",
            md: "40px 0",
          },
          background: "white",
          overflow: "hidden",
        }}
      >
        <Container
          maxWidth="lg"
          sx={{
            position: "relative",
            zIndex: 2,
          }}
        >
          <Box
            sx={{
              textAlign: "center",
              mb: {
                xs: 6,
                md: 8,
              },
              margin: 0,
              padding: 0,
            }}
          >
            <Typography
              component="h2"
              variant="h2"
              sx={{
                fontSize: {
                  xs: "2rem",
                  sm: "2.8rem",
                  md: "2.2rem",
                },
                fontWeight: 800,
                mb: 0,
                background:
                  "linear-gradient(135deg, #2b2b3a 0%, #5f6f85 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                display: "inline-block",
              }}
            >
              Frequently Asked Questions
            </Typography>

            <Typography
              component="p"
              variant="h6"
              sx={{
                color: "text.secondary",
                maxWidth: 700,
                mx: "auto",
                fontSize: {
                  xs: "1rem",
                  sm: "1.2rem",
                },
                fontWeight: 400,
                lineHeight: 1.6,
                mb: 1,
              }}
            >
              Find answers to common questions about home interior
              design, project planning, modular kitchens, renovation
              and interior design costs in Kolkata.
            </Typography>
          </Box>

          <Box
            sx={{
              background: "white",
              borderRadius: "24px",
              margin: 0,
              padding: {
                xs: "18px",
                sm: "20px",
                md: "30px",
              },
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.08)",
              position: "relative",
              overflow: "hidden",
              border: "1px solid rgba(224, 224, 224, 0.5)",
            }}
          >
            <Grid container spacing={4}>
              {[0, 1].map((colIndex) => {
                const totalFaqs = faqs?.length || 0;
                const itemsPerColumn = Math.ceil(totalFaqs / 2);
                const start = colIndex * itemsPerColumn;
                const end = Math.min(
                  start + itemsPerColumn,
                  totalFaqs
                );

                return (
                  <Grid item xs={12} md={6} key={colIndex}>
                    {faqs?.slice(start, end).map((faq) => (
                      <Box
                        key={faq.id}
                        sx={{
                          mb: 1,
                          padding: 0,
                          position: "relative",

                          "&:before": {
                            content: '""',
                            position: "absolute",
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: "3px",
                            background: expandedFaqs.includes(faq.id)
                              ? faq.color
                              : "transparent",
                            borderRadius: "2px",
                            transition: "all 0.3s ease",
                          },
                        }}
                      >
                        <Accordion
                          expanded={expandedFaqs.includes(faq.id)}
                          onChange={() => handleFaqToggle(faq.id)}
                          sx={{
                            background: "transparent",
                            boxShadow: "none",
                            margin: 0,
                            padding: 0,
                            borderRadius: "12px !important",
                            border: "1px solid rgba(104, 44, 44, 0.8)",

                            "&:before": {
                              display: "none",
                            },

                            "&.Mui-expanded": {
                              borderColor: faq.color,
                              background: `${faq.color}08`,
                              boxShadow: `0 5px 20px ${faq.color}20`,
                            },

                            "&:hover": {
                              borderColor: faq.color,
                              transform: "translateY(-2px)",
                              boxShadow: `0 8px 25px ${faq.color}15`,
                            },

                            transition: "all 0.3s ease",
                          }}
                        >
                          <AccordionSummary
                            sx={{
                              padding: {
                                xs: "12px 0",
                                sm: "16px 0",
                                md: "0px 0",
                              },
                              minHeight: "auto !important",

                              "&.Mui-expanded": {
                                borderBottom:
                                  "1px solid rgba(0,0,0,0.05)",
                              },

                              "&:hover": {
                                background: "transparent",
                              },
                            }}
                            expandIcon={
                              <Box
                                sx={{
                                  width: 28,
                                  height: 28,
                                  borderRadius: "8px",
                                  background: expandedFaqs.includes(
                                    faq.id
                                  )
                                    ? `${faq.color}15`
                                    : "rgba(0,0,0,0.05)",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  transition: "all 0.3s ease",
                                }}
                              >
                                <ExpandMoreIcon
                                  sx={{
                                    fontSize: 20,
                                    color: expandedFaqs.includes(faq.id)
                                      ? faq.color
                                      : "#999",
                                    transform: expandedFaqs.includes(
                                      faq.id
                                    )
                                      ? "rotate(180deg)"
                                      : "rotate(0)",
                                    transition: "transform 0.3s ease",
                                  }}
                                />
                              </Box>
                            }
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: {
                                  xs: 2,
                                  sm: 3,
                                },
                                flex: 1,
                                p: 0,
                                m: 0,
                              }}
                            >
                              <Typography
                                component="h3"
                                variant="subtitle1"
                                sx={{
                                  fontWeight: 600,
                                  fontSize: {
                                    xs: "0.875rem",
                                    sm: "1rem",
                                  },
                                  color: "#1a1a1a",
                                  flex: 1,
                                  px: 2,
                                  py: 0,
                                  m: 0,
                                }}
                              >
                                {faq.question}
                              </Typography>
                            </Box>
                          </AccordionSummary>

                          <AccordionDetails
                            sx={{
                              padding: {
                                xs: "12px 0 12px 44px",
                                sm: "20px 0 20px 56px",
                                md: "20px 0 20px 72px",
                              },
                              mx: 1,
                              my: 0,
                            }}
                          >
                            <Typography
                              component="p"
                              variant="body1"
                              sx={{
                                color: "#666",
                                fontSize: {
                                  xs: "0.875rem",
                                  sm: "0.95rem",
                                },
                                lineHeight: 1.7,
                              }}
                            >
                              {faq.answer}
                            </Typography>
                          </AccordionDetails>
                        </Accordion>
                      </Box>
                    ))}
                  </Grid>
                );
              })}
            </Grid>
          </Box>
        </Container>
      </Box>

      {/* =========================
          CTA SECTION
      ========================= */}

      <Box className="cta-section">
        <Container maxWidth="lg">
          <Box className="cta-content">
            <Box className="cta-icon">
              <CallEndIcon
                sx={{
                  fontSize: {
                    xs: 40,
                    sm: 50,
                    md: 60,
                  },
                  color: "#FF6B35",
                }}
              />
            </Box>

            <Typography
              component="h2"
              className="cta-title"
              variant="h2"
              sx={{
                fontSize: {
                  xs: "1.8rem",
                  sm: "2.5rem",
                  md: "3rem",
                },
                px: 2,
              }}
            >
              {cta?.title}
            </Typography>

            <Typography
              component="p"
              className="cta-subtitle"
              variant="h6"
              sx={{
                opacity: 0.9,
                mb: {
                  xs: 3,
                  sm: 4,
                },
                fontSize: {
                  xs: "1rem",
                  sm: "1.25rem",
                },
                px: 2,
              }}
            >
              {cta?.subtitle}
            </Typography>

            <Stack className="cta-buttons">
              <Button
                variant="contained"
                size="small"
                onClick={() => {
                  setSelectedBrochure(null);
                  setOpenForm(true);
                }}
                endIcon={<ArrowForwardIcon />}
                sx={{
                  px: {
                    xs: 2,
                    sm: 2.5,
                    md: 3,
                  },
                  py: {
                    xs: 0.75,
                    sm: 0.75,
                  },
                  fontSize: {
                    xs: "0.875rem",
                    sm: "0.9375rem",
                  },
                }}
              >
                Book Free Consultation
              </Button>

              <Button
                variant="outlined"
                size="large"
                onClick={() =>
                  (window.location.href = `tel:${cta?.phone}`)
                }
                className="cta-button-secondary"
                sx={{
                  px: {
                    xs: 3,
                    sm: 4,
                    md: 5,
                  },
                  py: {
                    xs: 1.25,
                    sm: 1.5,
                  },
                  fontSize: {
                    xs: "1rem",
                    sm: "1.1rem",
                  },
                }}
              >
                Call Now: {cta?.phone}
              </Button>
            </Stack>

            <Stack className="cta-features">
              {cta?.features?.map((feature, index) => (
                <Box
                  key={index}
                  className="cta-feature"
                >
                  <CheckCircleIcon
                    sx={{
                      fontSize: {
                        xs: 16,
                        sm: 20,
                      },
                    }}
                  />

                  <Typography
                    component="span"
                    variant="body2"
                    sx={{
                      fontSize: {
                        xs: "0.875rem",
                        sm: "0.9rem",
                      },
                    }}
                  >
                    {feature}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* =========================
          CHAT BUTTON
      ========================= */}

      <ChatButton />

      {/* =========================
          CONSULTATION FORM
          (single instance, receives the selected brochure)
      ========================= */}

      <ConsultationFormDialog
        open={openForm}
        onClose={() => {
          setOpenForm(false);
          setSelectedBrochure(null);
        }}
        brochure={selectedBrochure}
      />
    </div>
  );
};

export default Home;