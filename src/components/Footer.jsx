import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Container, Grid, Typography, Link, IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";

import LogoImage from "../images/decodia-logo.png";
import newProject1 from "../images/newProject/newProject1.png";
import newProject11 from "../images/newProject/newProject11.png";
import newProject10 from "../images/newProject/newProject10.png";
import newProject13 from "../images/newProject/newProject13.png";
import newProject15 from "../images/newProject/newProject15.jpg";
import newProject4 from "../images/newProject/newProject4.jpg";
import newProject5 from "../images/newProject/newProject5.jpg";
import newProject8 from "../images/newProject/newProject8.png";
import newProject12 from "../images/newProject/newProject12.png";

const Footer = () => {
  const colors = {
    charcoalGrey: "#0d1117",
    charcoalLight: "#21262d",
    terracotta: "#ff6b35",
    terracottaLight: "#ff8e53",
    softOlive: "#38b2ac",
    pureWhite: "#ffffff",
    accentBlue: "#4299e1",
  };

  const galleryImages = [
    newProject1, newProject10, newProject11,
    newProject13, newProject15, newProject4,
    newProject5, newProject8, newProject12,
  ];

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  const sectionTitleSx = (accent) => ({
    fontSize: "1.1rem",
    fontWeight: 700,
    mb: 2,
    fontFamily: "'Playfair Display', serif",
    color: colors.pureWhite,
    position: "relative",
    display: "inline-block",
    "&::after": {
      content: '""',
      position: "absolute",
      bottom: -6,
      left: 0,
      width: 30,
      height: "2px",
      background: accent,
      borderRadius: "1px",
    },
  });

  const contactSx = { fontSize: "0.85rem", fontWeight: 600, color: colors.pureWhite, lineHeight: 1.5, wordBreak: "break-word" };
  const subTextSx = { fontSize: "0.75rem", color: "rgba(255,255,255,0.6)", mt: 0.5 };

  return (
    <Box
      className="footer-wrapper"
      sx={{
        backgroundColor: colors.charcoalGrey,
        color: colors.pureWhite,
        pt: 4,
        pb: 3,
        mt: "auto",
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 6 } }}>
        
        <Grid container spacing={4} justifyContent="space-between">
          
          {/* Column 1: Logo + Brand + Social */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
              <img
                src={LogoImage}
                alt="Decodia Design Studio Logo"
                style={{
                  height: 65,
                  width: "auto",
                  marginBottom: 8,
                  filter: "drop-shadow(0 4px 12px rgba(255,107,53,0.3))",
                }}
              />
              <Typography
                sx={{
                  fontSize: "1.2rem",
                  fontWeight: 800,
                  mb: 0.5,
                  fontFamily: "'Playfair Display', serif",
                  color: colors.pureWhite,
                  lineHeight: 1.2,
                }}
              >
                Decodia Design Studio
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.85rem",
                  mb: 2,
                  fontWeight: 600,
                  color: colors.terracottaLight,
                  letterSpacing: "0.5px",
                }}
              >
                Where Design Meets Innovation
              </Typography>

              <Box sx={{ display: "flex", gap: 1 }}>
                <IconButton size="small" component="a" href="#" sx={{ backgroundColor: "rgba(255,255,255,0.1)", color: colors.pureWhite, "&:hover": { backgroundColor: colors.terracotta } }}>
                  <FacebookIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" component="a" href="#" sx={{ backgroundColor: "rgba(255,255,255,0.1)", color: colors.pureWhite, "&:hover": { backgroundColor: "#E4405F" } }}>
                  <InstagramIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" component="a" href="#" sx={{ backgroundColor: "rgba(255,255,255,0.1)", color: colors.pureWhite, "&:hover": { backgroundColor: "#0A66C2" } }}>
                  <LinkedInIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>
          </Grid>

          {/* Column 2: Quick Links */}
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Typography sx={sectionTitleSx(colors.terracotta)}>
              Quick Links
            </Typography>
            <Typography sx={{ fontSize: "0.85rem", fontWeight: 600, mb: 1.5, color: colors.terracottaLight }}>
              Our Links
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.8 }}>
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  component={RouterLink}
                  to={link.path}
                  sx={{
                    fontSize: "0.85rem",
                    fontWeight: 500,
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    "&:hover": { color: colors.terracottaLight, transform: "translateX(3px)" },
                  }}
                >
                  <Box sx={{ width: "5px", height: "5px", borderRadius: "50%", backgroundColor: colors.terracotta, opacity: 0.7, flexShrink: 0 }} />
                  {link.name}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Column 3: Gallery */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography sx={sectionTitleSx(colors.softOlive)}>
              Our Gallery
            </Typography>
            <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px", width: "100%", maxWidth: 260 }}>
              {galleryImages.map((img, index) => (
                <Box
                  key={index}
                  component="img"
                  src={img}
                  alt={`Gallery ${index + 1}`}
                  sx={{
                    width: "100%",
                    aspectRatio: "1 / 1",
                    objectFit: "cover",
                    borderRadius: "4px",
                    "&:hover": { transform: "scale(1.05)", boxShadow: `0 4px 15px ${colors.charcoalGrey}80` },
                  }}
                />
              ))}
            </Box>
          </Grid>

          {/* Column 4: Contact Info */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography sx={sectionTitleSx(colors.accentBlue)}>
              Contact Info
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
              
              {/* Phone */}
              <Box sx={{ display: "flex", alignItems: "flex-start" }}>
                <PhoneIcon sx={{ color: colors.terracotta, fontSize: 18, mt: 0.5, flexShrink: 0 }} />
                <Box sx={{ ml: 1.5 }}>
                  <Typography sx={contactSx}>+91 8100364941</Typography>
                  <Typography sx={contactSx}>+91 83708 25457</Typography>
                  <Typography sx={subTextSx}>Call us anytime</Typography>
                </Box>
              </Box>

              {/* Email */}
              <Box sx={{ display: "flex", alignItems: "flex-start" }}>
                <EmailIcon sx={{ color: colors.softOlive, fontSize: 18, mt: 0.5, flexShrink: 0 }} />
                <Box sx={{ ml: 1.5 }}>
                  <Typography sx={contactSx}>decodiaofficial@gmail.com</Typography>
                  <Typography sx={contactSx}>info@decodia.in</Typography>
                  <Typography sx={subTextSx}>Response within 24 hours</Typography>
                </Box>
              </Box>

              {/* Address */}
              <Box sx={{ display: "flex", alignItems: "flex-start" }}>
                <LocationOnIcon sx={{ color: colors.accentBlue, fontSize: 18, mt: 0.5, flexShrink: 0 }} />
                <Box sx={{ ml: 1.5 }}>
                  <Typography sx={contactSx}>Decodia</Typography>
                  <Typography sx={contactSx}>P S Abacus - 703, 7th Floor</Typography>
                  <Typography sx={contactSx}>NH12, Action Area IIE, Newtown</Typography>
                  <Typography sx={contactSx}>West Bengal 700161</Typography>
                  <Typography sx={subTextSx}>Visit our studio</Typography>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Copyright */}
        <Box sx={{ mt: 5, pt: 2.5, borderTop: `1px solid ${colors.charcoalLight}`, textAlign: "center" }}>
          <Typography sx={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.7)" }}>
            © 2023 Decodia Design Studio. All Rights Reserved.
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "center", mt: 0.5 }}>
            <Link component={RouterLink} to="/privacy-policy" sx={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.5)", textDecoration: "none", "&:hover": { color: colors.terracottaLight } }}>
              Privacy Policy
            </Link>
          </Box>
          <Typography sx={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.45)", mt: 0.5 }}>
            Premium Interior Design Services • 5-Star Rated • Satisfying Projects Completed
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;