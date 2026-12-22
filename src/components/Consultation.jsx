import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Alert,
  Snackbar,
  useTheme,
  useMediaQuery,
  Avatar,
  IconButton,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SparklesIcon from "@mui/icons-material/AutoAwesome";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

const ConsultationPage = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  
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
    pureWhite: "#ffffff",
  };

  const fonts = {
    header: "'Playfair Display', serif",
    body: "'Montserrat', sans-serif",
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const [snackbarOpen, setSnackbarOpen] = useState(false);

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
    setFormData({
      name: "",
      email: "",
      phone: "",
      projectType: "",
      message: "",
    });
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${colors.charcoalGrey} 0%, ${colors.charcoalMedium} 100%)`,
        paddingTop: isMobile ? 4 : 8,
        paddingBottom: 8,
      }}
    >
      <Container maxWidth="md">
        {/* Back Button */}
        <IconButton
          onClick={() => navigate(-1)}
          sx={{
            position: "absolute",
            top: isMobile ? 80 : 100,
            left: isMobile ? 20 : 40,
            color: colors.pureWhite,
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            "&:hover": {
              backgroundColor: "rgba(255, 255, 255, 0.2)",
            },
          }}
        >
          <ArrowBackIcon />
        </IconButton>

        {/* Main Content */}
        <Box
          sx={{
            background: "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(10px)",
            borderRadius: "24px",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            overflow: "hidden",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
          }}
        >
          {/* Header Section */}
          <Box
            sx={{
              padding: isMobile ? 3 : 4,
              textAlign: "center",
              background: `linear-gradient(135deg, ${colors.terracotta}20 0%, ${colors.softOlive}20 100%)`,
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <SparklesIcon
              sx={{
                fontSize: 48,
                color: colors.terracotta,
                mb: 2,
              }}
            />
            <Typography
              variant="h1"
              sx={{
                fontFamily: fonts.header,
                fontWeight: 700,
                color: colors.pureWhite,
                fontSize: isMobile ? "2rem" : "2.5rem",
                mb: 1,
              }}
            >
              Free Design Consultation
            </Typography>
            <Typography
              sx={{
                fontFamily: fonts.body,
                color: "rgba(255, 255, 255, 0.8)",
                fontSize: isMobile ? "0.9rem" : "1rem",
                maxWidth: "600px",
                margin: "0 auto",
              }}
            >
              Schedule a personalized 30-minute call with our design experts to discuss your project goals, requirements, and get actionable insights.
            </Typography>
          </Box>

          {/* Form Section */}
          <Box sx={{ padding: isMobile ? 3 : 4 }}>
            <form onSubmit={handleSubmit}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                {/* Name Field */}
                <Box sx={{ position: "relative" }}>
                  <PersonIcon
                    sx={{
                      position: "absolute",
                      left: 16,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "rgba(255, 255, 255, 0.7)",
                      zIndex: 1,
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
                        paddingLeft: "52px",
                        paddingRight: "16px",
                        borderRadius: "12px",
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        "&:hover": {
                          borderColor: colors.terracotta,
                        },
                        "&.Mui-focused": {
                          borderColor: colors.terracotta,
                          boxShadow: `0 0 0 3px ${colors.terracotta}20`,
                        },
                        "& fieldset": {
                          border: "none",
                        },
                        "& input": {
                          padding: "14px 0",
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
                      left: 16,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "rgba(255, 255, 255, 0.7)",
                      zIndex: 1,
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
                        paddingLeft: "52px",
                        paddingRight: "16px",
                        borderRadius: "12px",
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        "&:hover": {
                          borderColor: colors.terracotta,
                        },
                        "&.Mui-focused": {
                          borderColor: colors.terracotta,
                          boxShadow: `0 0 0 3px ${colors.terracotta}20`,
                        },
                        "& fieldset": {
                          border: "none",
                        },
                        "& input": {
                          padding: "14px 0",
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
                      left: 16,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "rgba(255, 255, 255, 0.7)",
                      zIndex: 1,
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
                        paddingLeft: "52px",
                        paddingRight: "16px",
                        borderRadius: "12px",
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        "&:hover": {
                          borderColor: colors.terracotta,
                        },
                        "&.Mui-focused": {
                          borderColor: colors.terracotta,
                          boxShadow: `0 0 0 3px ${colors.terracotta}20`,
                        },
                        "& fieldset": {
                          border: "none",
                        },
                        "& input": {
                          padding: "14px 0",
                        },
                      },
                    }}
                  />
                </Box>

                {/* Project Type */}
                <TextField
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleInputChange}
                  placeholder="Project Type (e.g., Website Redesign, Brand Identity, App Design)"
                  fullWidth
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      fontFamily: fonts.body,
                      color: colors.pureWhite,
                      padding: "14px 16px",
                      borderRadius: "12px",
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      "&:hover": {
                        borderColor: colors.terracotta,
                      },
                      "&.Mui-focused": {
                        borderColor: colors.terracotta,
                        boxShadow: `0 0 0 3px ${colors.terracotta}20`,
                      },
                      "& fieldset": {
                        border: "none",
                      },
                      "& textarea": {
                        minHeight: "100px",
                      },
                    },
                  }}
                  multiline
                  rows={3}
                />

                {/* Additional Message */}
                <TextField
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your project goals, timeline, and any specific requirements..."
                  fullWidth
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      fontFamily: fonts.body,
                      color: colors.pureWhite,
                      padding: "14px 16px",
                      borderRadius: "12px",
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      "&:hover": {
                        borderColor: colors.terracotta,
                      },
                      "&.Mui-focused": {
                        borderColor: colors.terracotta,
                        boxShadow: `0 0 0 3px ${colors.terracotta}20`,
                      },
                      "& fieldset": {
                        border: "none",
                      },
                      "& textarea": {
                        minHeight: "120px",
                      },
                    },
                  }}
                  multiline
                  rows={4}
                />

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  size="large"
                  endIcon={<ArrowOutwardIcon />}
                  sx={{
                    fontFamily: fonts.body,
                    fontWeight: 700,
                    fontSize: "1rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    borderRadius: "12px",
                    padding: "16px",
                    backgroundColor: colors.terracotta,
                    color: colors.pureWhite,
                    boxShadow: `0 8px 24px ${colors.terracotta}40`,
                    "&:hover": {
                      backgroundColor: colors.terracottaDark,
                      boxShadow: `0 12px 32px ${colors.terracotta}60`,
                      transform: "translateY(-2px)",
                    },
                    transition: "all 0.3s ease",
                    mt: 2,
                  }}
                >
                  Schedule Free Consultation
                </Button>
              </Box>
            </form>

            {/* Benefits List */}
            <Box
              sx={{
                mt: 6,
                padding: 3,
                borderRadius: "16px",
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.05)",
              }}
            >
              <Typography
                sx={{
                  fontFamily: fonts.header,
                  fontWeight: 600,
                  color: colors.pureWhite,
                  fontSize: "1.2rem",
                  mb: 2,
                }}
              >
                What you'll get:
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                {[
                  "Personalized design strategy session",
                  "Project scope & timeline estimation",
                  "Technology stack recommendations",
                  "Budget planning guidance",
                  "Actionable next steps",
                ].map((item, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    <Box
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: "50%",
                        background: colors.softOlive,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Typography
                        sx={{
                          color: colors.charcoalGrey,
                          fontSize: "0.8rem",
                          fontWeight: 700,
                        }}
                      >
                        {index + 1}
                      </Typography>
                    </Box>
                    <Typography
                      sx={{
                        fontFamily: fonts.body,
                        color: "rgba(255, 255, 255, 0.8)",
                      }}
                    >
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>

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
            borderRadius: "12px",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
          }}
        >
          Thank you! We'll contact you within 24 hours to schedule your free consultation.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ConsultationPage;