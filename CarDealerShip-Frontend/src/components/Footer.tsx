import React from "react";
import {
  Box,
  Container,
  Typography,
  useTheme,
  alpha,
} from "@mui/material";
import Grid from "@mui/material/Grid";

interface NavLink {
  text: string;
}

interface FooterNavLinkColumnProps {
  links: NavLink[];
}

const footerLinks = {
  column1: [
    { text: "Control" },
    { text: "Scalability" },
    { text: "Supported by Experts" },
    { text: "Performance & Security" },
  ],
  column2: [
    { text: "Integrated Platform" },
    { text: "Payroll" },
    { text: "Human Resources" },
    { text: "Workforce Management" },
    { text: "Recruiting & Onboarding" },
  ],
  column3: [
    { text: "Blog" },
    { text: "I'm a Client" },
  ],
  column4: [
    { text: "About Us" },
    { text: "Careers" },
    { text: "Newsroom" },
    { text: "Contact Us" },
  ],
};

const FooterNavLinkColumn: React.FC<FooterNavLinkColumnProps> = ({ links }) => {
  const theme = useTheme();
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 0.6 }}>
      {links.map((link, index) => (
        <Typography
          key={index}
          variant="body2"
          sx={{
            color: "text.primary",
            fontWeight: 400,
            cursor: "pointer",
            transition: "color 0.3s ease, transform 0.3s ease",
            "&:hover": {
              color: theme.palette.primary.main,
              transform: "translateX(4px)",
            },
          }}
        >
          {link.text}
        </Typography>
      ))}
    </Box>
  );
};

const Footer: React.FC = () => {
  const theme = useTheme();

  const contactBoxColor =
    theme.palette.mode === "light" ? "#2D333F" : alpha("#fff", 0.08);

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor:
          theme.palette.mode === "light"
            ? alpha(theme.palette.grey[100], 0.8)
            : theme.palette.background.paper,
        py: 6,
        width: "100%",
      }}
    >
      <Container maxWidth="lg">
        {/* --- Logo + Links + Contact --- */}
        <Grid
          container
          spacing={4}
          justifyContent="space-between"
          alignItems="flex-start"
        >
          {/* Logo */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <img src="https://i.postimg.cc/Jn3tTc9D/Group-8.png" alt="N/a" />
            </Box>
          </Grid>

          {/* Navigation Columns */}
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <Grid container spacing={3}>
              <Grid size={{ xs: 6, md: 3 }}>
                <FooterNavLinkColumn links={footerLinks.column1} />
              </Grid>
              <Grid size={{ xs: 6, md: 3 }}>
                <FooterNavLinkColumn links={footerLinks.column2} />
              </Grid>
              <Grid size={{ xs: 6, md: 3 }}>
                <FooterNavLinkColumn links={footerLinks.column3} />
              </Grid>
              <Grid size={{ xs: 6, md: 3 }}>
                <FooterNavLinkColumn links={footerLinks.column4} />
              </Grid>
            </Grid>
          </Grid>

          {/* Contact Box */}
          <Grid
            size={{
              xs: 12,
              sm: 6,
              md: 3,
            }}
            sx={{
              display: "flex",
              justifyContent: { xs: "flex-start", md: "flex-end" },
            }}
          >
            <Box
              sx={{
                backgroundColor: contactBoxColor,
                color: "white",
                p: 3,
                borderRadius: "12px",
                borderTopRightRadius: 0,
                borderBottomRightRadius: "30px",
                width: "fit-content",
                minWidth: 250,
                textAlign: "right",
              }}
            >
              <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                support@example.com
              </Typography>
              <Typography
                variant="body2"
                sx={{ mt: 1, color: alpha(theme.palette.common.white, 0.7) }}
              >
                900-140 10th Avenue SE
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: alpha(theme.palette.common.white, 0.7) }}
              >
                Calgary, AB T2G 0R1
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Bottom Section */}
        <Box
          sx={{
            pt: 2,
            mt: 4,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Typography variant="caption" color="text.secondary">
            © {new Date().getFullYear()} Motors. All rights reserved.
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Privacy Policy | Terms of Use
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
