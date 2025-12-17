import React from "react";
import CarDealershipHero from "../components/Hero";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Typography,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client";
import Loading from "../components/Loading";
import NotFound from "../components/NotFound";

// --- INTERFACES ---

interface CheckItem {
  id: string;
  icon_link: string;
  title: string;
}
interface Home_Hero {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  primaryButtonText: string;
  primaryButtonLink: string;
}
interface Home_EV {
  id: string;
  icon_link: string;
  title: string;
  description: string;
}
interface Home_Featured_Cars_Cards {
  id: string;
  primaryModel: string;
  fullTitle: string;
  originalPrice: number;
  currentPrice: number;
  year: number;
  bodyStyle: string;
  transmission: string;
  imageUrl: string;
}

interface Home_What_Provides {
  id: string;
  img_url: string;
  title: string;
  top_description: string;
  bottom_description: string;
  cta_btn_title: string;
  ceo_img_url: string;
  ceo_name: string;
  ceo_role: string;
  provides_checks: CheckItem[];
}
interface Home_Our_Partners {
  id: string;
  Partner_logo_Url: string;
  width: number;
  height: number;
}
interface Home_Download {
  id: string;
  Download_title: string;
  Download_Description: string;
  download_img_url: string;
  app_store_link: string;
  play_store_link: string;
  download_checks: CheckItem[];
}


interface HomeInterfaces {
  home: {
    Home_Hero: Home_Hero;
    Home_EV: Home_EV[]; 
    Home_Featured_Cars_Cards: Home_Featured_Cars_Cards[]; 
    Home_What_Provides: Home_What_Provides;
    Home_Our_Partners: Home_Our_Partners[]; 
    Home_Download: Home_Download;
  };
}


const Home: React.FC = () => {
  const HOME_QUERY = gql`
    query GetHomeData {
      home {
        # Home_Hero Component (Single Object)
        Home_Hero {
          id
          title
          subtitle
          description
          imageUrl
          primaryButtonText
          primaryButtonLink
        }

        # Home_EV Component (Repeater/List)
        Home_EV {
          id
          icon_link
          title
          description
        }

        # Home_Featured_Cars_Cards Component (Repeater/List)
        Home_Featured_Cars_Cards {
          id
          primaryModel
          fullTitle
          originalPrice
          currentPrice
          year
          bodyStyle
          transmission
          imageUrl
        }

        # Home_What_Provides Component (Single Object)
        Home_What_Provides {
          id
          img_url
          title
          top_description
          bottom_description
          cta_btn_title
          ceo_img_url
          ceo_name
          ceo_role
          provides_checks {
            id
            icon_link
            title
          }
        }

        # Home_Our_Partners Component (Repeater/List)
        Home_Our_Partners {
          id
          Partner_logo_Url
          width
          height
        }

        # Home_Download Component (Single Object)
        Home_Download {
          id
          Download_title
          Download_Description
          download_img_url
          app_store_link
          play_store_link
          download_checks {
            id
            icon_link
            title
          }
        }
      }
    }
  `;
  const { loading, error, data } = useQuery<HomeInterfaces>(HOME_QUERY);
  if (loading) return <Loading/>;
  if (error) return <p style={{textAlign:"center",color:"red"}}>{error.message}</p>;

  const homedata = data?.home;

  if (!homedata) return <NotFound/>;

  const {
    Home_Hero,
    Home_EV,
    Home_Featured_Cars_Cards,
    Home_What_Provides,
    Home_Our_Partners,
    Home_Download,
  } = homedata;

  const carsData = Home_Featured_Cars_Cards || [];
  const partnersData = Home_Our_Partners || [];
  const evData = Home_EV || [];

  return (
    <>
      <div>
        {Home_Hero && (
          <CarDealershipHero
            title={Home_Hero.title}
            subtitle={Home_Hero.subtitle}
            description={Home_Hero.description}
            imageUrl={Home_Hero.imageUrl}
            primaryButtonText={Home_Hero.primaryButtonText}
            primaryButtonLink={Home_Hero.primaryButtonLink}
          />
        )}
      </div>

      {/* --- Our Solutions --- */}

      <Container
        maxWidth="xl"
        sx={{
          backgroundColor: "#FBFBFB",
          py: { xs: 4, md: 8 },
          textAlign: "center",
        }}
      >
        {/* Heading */}
        <Typography
          sx={{
            fontFamily: "Poppins",
            fontWeight: 500,
            fontSize: { xs: "24px", sm: "32px", md: "40px" },
            lineHeight: { xs: "34px", sm: "46px", md: "60px" },
            color: "#363636",
            mb: 4,
          }}
        >
          We Provides Best <br /> Solution EV Vehicles
        </Typography>

        {/* Grid Cards */}
        <Grid container spacing={3} justifyContent="center">
        
          {evData.map((sol) => (
            <Grid
              key={sol.id}
              

              size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
              sx={{ textAlign: "left" }}
            >
              <img src={sol.icon_link} alt={sol.title} />

              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: 600,
                  fontSize: { xs: "18px", md: "24px" },
                  lineHeight: "36px",
                  color: "#363636",
                  mt: 1,
                }}
              >
                {sol.title}
              </Typography>

              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: 500,
                  fontSize: "16px",
                  lineHeight: "28px",
                  color: "#606060",
                  maxWidth: 316,
                  mt: 1,
                }}
              >
                {sol.description}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* --- Our Featured Cars --- */}

      <Container maxWidth="lg">
        <Typography
          sx={{
            fontFamily: "Poppins",
            fontStyle: "normal",
            fontWeight: 500,
            fontSize: "40px",
            lineHeight: "60px",
            color: "#363636",
            textAlign: "center",
          }}
        >
          Our Featured Cars
        </Typography>
        <Typography
          sx={{
            maxWidth: 745,
            fontFamily: "Poppins",
            fontStyle: "normal",
            fontWeight: 500,
            fontSize: "16px",
            lineHeight: "28px",
            textAlign: "center",
            color: "#606060",
            mx: "auto",
            mb: 2,
          }}
        >
          Car Dealer is the most enticing, creative, modern and multipurpose
          auto dealer Premium Wordpress Theme. Suitable for any car dealer
          websites, business or corporate websites.
        </Typography>
        <Grid container spacing={4} justifyContent="center">
          {carsData.map((car) => (
            <Grid
              size={{ xs: 12, sm: 8, md: 6, lg: 4 }}
              key={car.id}
            >
              <Card
                elevation={4}
                sx={{
                  borderRadius: 2,
                  transition: "0.3s",
                  "&:hover": { boxShadow: 8 },
                }}
              >
                {/* Card Media */}
                <Box sx={{ position: "relative" }}>
                  <CardMedia
                    component="img"
                    height="180"
                    image={car.imageUrl}
                    alt={car.fullTitle}
                  />

                  {/* Price Overlay */}
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: { xs: 10, sm: 10, md: 0 },
                      left: { xs: "50%", sm: "50%", md: 90 },
                      transform: {
                        xs: "translateX(-50%)",
                        sm: "translateX(-50%)",
                        md: "none",
                      },
                      width: { xs: "90%", sm: "85%", md: "75%" },
                      px: { xs: 0.5, sm: 1 },
                      pb: 1,
                    }}
                  >
                    <Box
                      sx={{
                        backgroundColor: "error.main",
                        color: "#fff",
                        p: { xs: 0.8, sm: 1 },
                        borderRadius: 2,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        boxShadow: 3,
                        flexDirection: { xs: "column", sm: "row" }, // stack on mobile
                        gap: { xs: 0.6, sm: 0 },
                      }}
                    >
                      {/* Price Section */}
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        {car.originalPrice > car.currentPrice && (
                          <Typography
                            variant="body2"
                            sx={{
                              textDecoration: "line-through",
                              color: "#ffd7d7",
                              mr: 1,
                              fontSize: { xs: "0.75rem", sm: "0.85rem" },
                            }}
                          >
                            ${car.originalPrice}
                          </Typography>
                        )}

                        <Typography
                          variant="h6"
                          fontWeight={800}
                          sx={{ fontSize: { xs: "1rem", sm: "1.25rem" } }}
                        >
                          ${car.currentPrice}
                        </Typography>
                      </Box>

                      {/* Tax Chip */}
                      <Paper
                        variant="outlined"
                        sx={{
                          px: { xs: 1, sm: 1.2 },
                          py: { xs: 0.2, sm: 0.3 },
                          fontSize: { xs: "0.6rem", sm: "0.7rem" },
                          borderRadius: 1,
                          color: "#ffffff",
                          borderColor: "#323232",
                          backgroundColor: "#323232",
                          cursor: "pointer",
                          textAlign: "center",
                        }}
                      >
                        Tax liable
                      </Paper>
                    </Box>
                  </Box>
                </Box>

                {/* Card Content */}
                <CardContent>
                  <Typography
                    variant="caption"
                    color="error.main"
                    sx={{
                      display: "block",
                      textTransform: "uppercase",
                      fontWeight: 600,
                      mb: 0.5,
                    }}
                  >
                    {car.primaryModel}
                  </Typography>
                  <Typography
                    variant="h6"
                    fontWeight={700}
                    sx={{
                      mb: 2,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {car.fullTitle}
                  </Typography>

                  {/* Bottom Details */}
                  <Grid
                    container
                    border={1}
                    borderColor="grey.200"
                    borderRadius={2}
                  >
                    <Grid size={{ xs: 4 }} textAlign="center" p={1}>
                      <Typography variant="caption" color="grey.600">
                        Year
                      </Typography>
                      <Typography fontWeight={700}>{car.year}</Typography>
                    </Grid>

                    <Grid size={{ xs: 4 }} textAlign="center" p={1}>
                      <Typography variant="caption" color="grey.600">
                        Style
                      </Typography>
                      <Typography fontWeight={700}>{car.bodyStyle}</Typography>
                    </Grid>

                    <Grid size={{ xs: 4 }} textAlign="center" p={1}>
                      <Typography variant="caption" color="grey.600">
                        Gear
                      </Typography>
                      <Typography fontWeight={700}>
                        {car.transmission}
                      </Typography>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* --- overlybox (Home_What_Provides) --- */}
      {/* Ensure Home_What_Provides exists before trying to render this section */}
      {Home_What_Provides && (
        <Container maxWidth="xl" sx={{ py: { xs: 4, md: 8 } }}>
          <Paper
            elevation={0}
            sx={{ backgroundColor: "white", p: { xs: 2, md: 6 } }}
          >
            <Grid container spacing={6} alignItems="center">
              {/* LEFT IMAGE */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Box
                  sx={{
                    position: "relative",
                    height: { xs: 300, sm: 400, md: 550 },
                    // Use the image URL from Home_What_Provides
                    backgroundImage: `url("${Home_What_Provides.img_url}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    borderRadius: 2,
                  }}
                />
              </Grid>

              {/* RIGHT CONTENT */}
              <Grid size={{ xs: 12, md: 6 }}>
                {/* Title */}
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: 600,
                    fontSize: { xs: "28px", sm: "36px", md: "48px" },
                    lineHeight: { xs: "42px", md: "72px" },
                    color: "#363636",
                    maxWidth: 550,
                  }}
                >
                  {/* Use the title from Home_What_Provides */}
                  {Home_What_Provides.title}
                </Typography>

                {/* Paragraph 1 */}
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: 500,
                    fontSize: "16px",
                    lineHeight: "28px",
                    color: "#606060",
                    mt: 2,
                    maxWidth: 550,
                  }}
                >
                  {/* Use the top_description from Home_What_Provides */}
                  {Home_What_Provides.top_description}
                </Typography>

                {/* Chips - Use provides_checks or fallback to hardcoded data */}
                <Box sx={{ display: "flex", gap: 2, my: 3, flexWrap: "wrap" }}>
                  {Home_What_Provides.provides_checks.length > 0
                    ? Home_What_Provides.provides_checks.map((check) => (
                        <Chip
                          key={check.id}
                          icon={
                            <CheckCircleIcon sx={{ color: "red !important" }} />
                          }
                          label={check.title}
                          sx={{
                            backgroundColor: "#F4F4F4",
                            fontWeight: 500,
                          }}
                        />
                      ))
                    : [
                        // Hardcoded fallback chips if provides_checks is empty
                        <Chip
                          key="online-appointment"
                          icon={
                            <CheckCircleIcon sx={{ color: "red !important" }} />
                          }
                          label="Online Appointment"
                          sx={{
                            backgroundColor: "#F4F4F4",
                            fontWeight: 500,
                          }}
                        />,
                        <Chip
                          key="auto-rent-service"
                          icon={
                            <CheckCircleIcon sx={{ color: "red !important" }} />
                          }
                          label="Auto Rent Service"
                          sx={{
                            backgroundColor: "#F4F4F4",
                            fontWeight: 500,
                          }}
                        />,
                      ]}
                </Box>

                {/* Paragraph 2 */}
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: 500,
                    fontSize: "16px",
                    lineHeight: "28px",
                    color: "#606060",
                    mt: 1,
                    maxWidth: 550,
                  }}
                >
                  {/* Use the bottom_description from Home_What_Provides */}
                  {Home_What_Provides.bottom_description}
                </Typography>

                {/* CTA BUTTON + FOUNDER */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: { xs: 2, md: 3 },
                    mt: 4,
                    flexWrap: "wrap",
                  }}
                >
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: "#DB2D2E",
                      textTransform: "none",
                      px: 4,
                      py: 1.5,
                      fontWeight: "bold",
                      "&:hover": { backgroundColor: "#b7282c" },
                    }}
                  >
                    {/* Use the cta_btn_title from Home_What_Provides */}
                    {Home_What_Provides.cta_btn_title}
                  </Button>

                  {/* Founder */}
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Avatar
                      // Use the ceo_img_url from Home_What_Provides
                      src={Home_What_Provides.ceo_img_url}
                      sx={{
                        width: 48,
                        height: 48,
                        border: "2px solid #DB2D2E",
                      }}
                    />
                    <Box>
                      <Typography sx={{ fontWeight: "bold" }}>
                        {/* Use the ceo_name from Home_What_Provides */}
                        {Home_What_Provides.ceo_name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {/* Use the ceo_role from Home_What_Provides */}
                        {Home_What_Provides.ceo_role}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Container>
      )}

      {/* --- Our Partners --- */}

      <Container maxWidth="lg" sx={{ py: 10, textAlign: "center" }}>
        {/* Title */}
        <Typography
          variant="h4"
          sx={{
            fontFamily: "Poppins",
            fontStyle: "normal",
            fontWeight: 500,
            fontSize: "40px",
            lineHeight: "60px",
            color: "#363636",
            textAlign: "center",
          }}
        >
          Our Partners & Supporters
        </Typography>

        {/* Logos Grid */}
        <Grid container spacing={4} justifyContent="center">
          {/* Fix: use 'partnersData' which is Home_Our_Partners, and correct prop names */}
          {partnersData.map((item) => (
            <Grid
              key={item.id}
              size={{ xs: 6, sm: 4, md: 1.5 }}
              display="flex"
              justifyContent="center"
            >
              <Box
                component="img"
                // Use the correct prop name: Partner_logo_Url
                src={item.Partner_logo_Url}
                alt="Partner Logo"
                sx={{
                  width: item.width,
                  height: item.height,
                  objectFit: "contain",
                }}
              />
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* --- Download app (Home_Download) --- */}
      {/* Ensure Home_Download exists before trying to render this section */}
      {Home_Download && (
        <Container sx={{ mb: 4 }}>
          <Grid container spacing={8} alignItems="center">
            <Grid size={{ xs: 12, md: 7 }}>
              <Box>
                {/* Title */}
                <Typography
                  variant="h3"
                  component="h2"
                  sx={{
                    fontStyle: "normal",
                    fontWeight: 600,
                    fontSize: "48px",
                    lineHeight: "72px",
                    color: "#363636",
                  }}
                >
                  {/* Use the Download_title from Home_Download */}
                  {Home_Download.Download_title}
                </Typography>

                {/* Introductory Text */}
                <Typography
                  sx={{
                    fontStyle: "normal",
                    fontWeight: 500,
                    fontSize: "16px",
                    lineHeight: "28px",
                  }}
                >
                  {/* Use the Download_Description from Home_Download */}
                  {Home_Download.Download_Description}
                </Typography>

                {/* Feature List - Use download_checks or fallback to hardcoded data */}
                <List
                  sx={{
                    fontStyle: "normal",
                    fontWeight: 500,
                    fontSize: "16px",
                    lineHeight: "28px",
                    color: "#363636",
                  }}
                >
                  {Home_Download.download_checks.length > 0
                    ? Home_Download.download_checks.map((check) => (
                        <ListItem
                          key={check.id}
                          disablePadding
                          sx={{ py: 0.5 }}
                        >
                          <ListItemIcon sx={{ minWidth: 35 }}>
                            {/* Red Check Icon */}
                            {/* In a real app, you might use the icon_link for a custom icon */}
                            <CheckCircleIcon sx={{ color: "#D90429" }} />
                          </ListItemIcon>
                          <ListItemText
                            primary={check.title}
                            primaryTypographyProps={{ variant: "body1" }}
                          />
                        </ListItem>
                      ))
                    : [
                        // Hardcoded fallback list items if download_checks is empty
                        "What maintenance does an electric car need?",
                        "Analysis each type for any excess tread wear.",
                        "Access control put an electric vehicle charge.",
                      ].map((text, index) => (
                        <ListItem key={index} disablePadding sx={{ py: 0.5 }}>
                          <ListItemIcon sx={{ minWidth: 35 }}>
                            <CheckCircleIcon sx={{ color: "#D90429" }} />
                          </ListItemIcon>
                          <ListItemText
                            primary={text}
                            primaryTypographyProps={{ variant: "body1" }}
                          />
                        </ListItem>
                      ))}
                </List>

                {/* Download Text */}
                <Typography
                  variant="h6"
                  component="p"
                  sx={{
                    fontWeight: "bold",
                    color: "#D90429",
                    mb: 2,
                  }}
                >
                  Download Now on:
                </Typography>

                {/* Download Badges */}
                <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                  <Box
                    component="img"
                    // Use app_store_link
                    src={Home_Download.app_store_link}
                    alt="Download on the App Store"
                    sx={{
                      height: 50,
                      cursor: "pointer",
                    }}
                  />
                  <Box
                    component="img"
                    // Use play_store_link
                    src={Home_Download.play_store_link}
                    alt="Get it on Google Play"
                    sx={{
                      height: 50,
                      cursor: "pointer",
                    }}
                  />
                </Box>
              </Box>
            </Grid>

            {/* === Right Column: Car Image === */}
            <Grid size={{ xs: 12, md: 5 }}>
              <Box sx={{ display: "flex", justifyContent: "center" }}>
                <Box
                  component="img"
                  // Use download_img_url
                  src={Home_Download.download_img_url}
                  alt="Red Sports Car"
                  sx={{
                    width: "100%",
                    maxWidth: 450,
                    height: "auto",
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      )}
    </>
  );
};

export default Home;
