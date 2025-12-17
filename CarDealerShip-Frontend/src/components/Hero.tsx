import React from "react";
import { Box, Typography, Button, Grid, Container } from "@mui/material";
interface HeroSectionProps {
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  primaryButtonText: string;
  primaryButtonLink: string;
}

const CarDealershipHero: React.FC<HeroSectionProps> = ({
  title,
  description,
  subtitle,
  imageUrl,
  primaryButtonText,
  primaryButtonLink,
}) => {
  return (
    <>
      <Box
        sx={{
          bgcolor: "background.paper",
          py: { xs: 8, md: 6 },
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
            {/* Text Content */}
            <Grid size={{ xs: 12, md: 6 }} component="div">
              <Typography
                variant="h3"
                component="h1"
                gutterBottom
                sx={{
                  fontWeight: "bold",
                  color: "#323232",
                  fontSize: { xs: "2.5rem", md: "3.5rem" },
                }}
              >
                {title}
              </Typography>
              <Typography
                variant="h6"
                component="p"
                sx={{
                  color: "#E31711",
                  mb: 4,
                  fontSize: { xs: "1rem", md: "1.25rem" },
                  fontWeight: "medium",
                }}
              >
                {subtitle}
              </Typography>
              <Typography
                variant="h6"
                component="p"
                sx={{
                  color: "text.secondary",
                  mb: 4,
                  fontSize: { xs: "1rem", md: "1.25rem" },
                }}
              >
                {description}
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 2,
                }}
              >
                <Button
                  variant="contained"
                  size="large"
                  href={primaryButtonLink}
                  sx={{
                    fontSize: "1.1rem",
                    boxShadow: "0 4px 14px 0 rgba(0, 6, 14, 0.751)",
                    backgroundColor: "#323232",
                    textTransform:"capitalize"
                  }}
                >
                  {primaryButtonText}
                </Button>
              </Box>
            </Grid>

            {/* Image */}
            <Grid
              size={{ xs: 12, md: 6 }}
              component="div"
              className="tilt-in-fwd-tr"
            >
              <Box
                component="img"
                src={imageUrl}
                alt={title}
                sx={{  
                  width: "100%",
                  height: "auto",
                  display: "block",
                  maxWidth: "100%",
                  objectFit: "cover",
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
};

export default CarDealershipHero;
