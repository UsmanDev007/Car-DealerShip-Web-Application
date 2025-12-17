import React from "react";
import CarDealershipHero from "../components/Hero";
// CORRECTED: Import Grid from @mui/material instead of @mui/system for prop consistency
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Card,
  CardContent,
  Container,
  IconButton,
  Typography,
  Grid, // Imported from @mui/material
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import Loading from "../components/Loading";
import NotFound from "../components/NotFound";

// --- INTERFACES ---
interface About_Hero {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  primaryButtonText: string;
  primaryButtonLink: string;
}
interface About_Team {
  id: number;
  Name: string;
  Role: string;
  email: string;
  phone: string; // CORRECTED: Changed from phone_number to phone to match the usage in JSX/Interface
  img_url: string;
}
interface About_FAQS {
  id: string;
  topic: string;
  detail: string;
}
interface AboutInterface {
  about: {
    // Corrected scalar types to 'string' to satisfy React's type system
    About_us_title: string;
    About_us_subtitle: string;
    About_us_description: string;
    About_us_bottom_detail: string;
    Ceo_img_url: string;
    About_Hero: About_Hero;
    About_Team: About_Team[];
    About_FAQS: About_FAQS[];
  };
}

// Removed the unused props from React.FC<AboutInterface>
const About: React.FC = () => {
  const ABOUT_QUERY = gql`
    query GetAboutData {
      about {
        About_us_title
        About_us_subtitle
        About_us_description
        About_us_bottom_detail
        Ceo_img_url
        # About_Hero Component (Single Object)
        About_Hero {
          id
          title
          subtitle
          description
          imageUrl
          primaryButtonText
          primaryButtonLink
        }
        #About_Team (Repeater/List)
        About_Team {
          id
          Name
          Role
          email
          phone: phone_number # ALIAS: Map the GraphQL field to the Interface field name
          img_url
        }
        # CORRECTED: Typo in the GraphQL field name corrected to About_FAQS
        About_FAQS {
          id
          topic
          detail
        }
      }
    }
  `;
  const { loading, error, data } = useQuery<AboutInterface>(ABOUT_QUERY);
  if (loading) return <Loading />;
  if (error)
    return <p style={{ textAlign: "center", color: "red" }}>{error.message}</p>;
  const aboutdata = data?.about;

  if (!aboutdata) return <NotFound />;

  const {
    About_Hero,
    About_Team,
    About_FAQS,
    About_us_title,
    About_us_subtitle,
    About_us_description,
    About_us_bottom_detail,
    Ceo_img_url,
  } = aboutdata;

  // Aliases for safer mapping/usage
  const teamMembers = About_Team || [];
  const faqsList = About_FAQS || [];

  return (
    <>
      <div>
        {About_Hero && (
          <CarDealershipHero
            title={About_Hero.title}
            subtitle={About_Hero.subtitle}
            description={About_Hero.description}
            imageUrl={About_Hero.imageUrl}
            primaryButtonText={About_Hero.primaryButtonText}
            primaryButtonLink={About_Hero.primaryButtonLink}
          />
        )}
      </div>

      {/* About us */}
      <Container maxWidth="lg">
        <Grid container alignItems="center" spacing={4}>
          <Grid size={{ xs: 12, md: 6 }}>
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
              {About_us_title}
            </Typography>
            <Typography
              variant="h6"
              component="p"
              sx={{
                color: "#DD1818",
                mb: 4,
                fontSize: { xs: "1rem", md: "1.25rem" },
                fontWeight: "medium",
              }}
            >
              {About_us_subtitle}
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
              {About_us_description}
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                maxWidth: 700,
                padding: 2,
              }}
            >
              {/* Vertical Red Bar */}
              <Box
                sx={{
                  width: "7px",
                  height: "100%",
                  minHeight: "60px",
                  backgroundColor: "#D90429",
                  marginRight: 2,
                  borderRadius: "2px",
                }}
              />

              {/* The Text Content */}
              <Typography
                variant="body1"
                sx={{
                  color: "#363636",
                  fontSize: { xs: "1rem", sm: "1.15rem" },
                  fontWeight: 400,
                  lineHeight: 1.6,
                }}
              >
                {About_us_bottom_detail}
              </Typography>
            </Box>
          </Grid>

          {/* Image */}
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{ display: "flex", justifyContent: "center" }}
          >
            <Box
              component="img"
              src={Ceo_img_url}
              alt="CEO Image"
              sx={{
                width: "100%",
                height: "auto",
                display: "block",
                maxWidth: { xs: "100%", md: "400px" },
                objectFit: "cover",
              }}
            />
          </Grid>
        </Grid>
      </Container>

      {/* Our Team */}
      <Container maxWidth="xl" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography
          sx={{
            fontFamily: "Poppins",
            fontStyle: "normal",
            fontWeight: 500,
            fontSize: "40px",
            lineHeight: "60px",
            color: "#363636",
            textAlign: "center",
            mb: 6,
          }}
        >
          Our Partners & Support Team
        </Typography>

        <Grid container spacing={{ xs: 3, md: 6 }} justifyContent="center">
          {teamMembers.map((member) => (
            // CORRECTED: Replaced 'size' with 'item' and standard breakpoints
            <Grid key={member.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <Card
                elevation={0}
                sx={{
                  borderRadius: 2,
                  overflow: "hidden",
                  transition: "0.3s ease",
                  "&:hover": { boxShadow: 6, transform: "translateY(-6px)" },
                }}
              >
                {/* Top Image */}
                <Box sx={{ position: "relative" }}>
                  <img
                    src={member.img_url}
                    alt={member.Name}
                    style={{ width: "100%", height: 300, objectFit: "cover" }}
                  />

                  {/* Contact Icons */}
                  <Box
                    sx={{
                      display: "flex",
                      gap: 2,
                      position: "absolute",
                      bottom: -20,
                      left: "50%",
                      transform: "translateX(-50%)",
                    }}
                  >
                    <IconButton
                      // Use member.phone directly now that the GraphQL query aliases it
                      href={`tel:${member.phone}`}
                      sx={{
                        bgcolor: "#DD1818",
                        color: "#fff",
                        "&:hover": { bgcolor: "#c41e1f" },
                      }}
                    >
                      <PhoneIcon />
                    </IconButton>
                    <IconButton
                      href={`mailto:${member.email}`}
                      sx={{
                        bgcolor: "#DD1818",
                        color: "#fff",
                        "&:hover": { bgcolor: "#c41e1f" },
                      }}
                    >
                      <EmailIcon />
                    </IconButton>
                  </Box>
                </Box>

                {/* Member Info */}
                <CardContent sx={{ mt: 3 }}>
                  <Typography
                    sx={{
                      fontFamily: "Poppins",
                      fontWeight: 600,
                      fontSize: "20px",
                      color: "#363636",
                    }}
                  >
                    {member.Name}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: "Poppins",
                      fontWeight: 400,
                      fontSize: "14px",
                      color: "#909090",
                      mb: 2,
                    }}
                  >
                    {member.Role}
                  </Typography>

                  <Typography sx={{ color: "#DD1818", mb: 1 }}>
                    {member.email}
                  </Typography>
                  <Typography sx={{ color: "#606060" }}>
                    {/* member.phone is correct because of the GraphQL alias 'phone: phone_number' */}
                    {member.phone}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* About_FAQS */}
      <Container maxWidth="xl" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography
          sx={{
            fontFamily: "Poppins",
            fontWeight: 600,
            fontSize: { xs: "32px", md: "42px" },
            lineHeight: "60px",
            color: "#363636",
            textAlign: "center",
            mb: 6,
          }}
        >
          Frequently Asked Questions
        </Typography>

        <Box sx={{ maxWidth: "900px", mx: "auto" }}>
          {faqsList.map((item, index) => (
            <Accordion
              key={index}
              disableGutters
              elevation={0}
              sx={{
                mb: 2,
                borderRadius: "12px !important",
                px: 1,
                bgcolor: "#fff",
                border: "1px solid #e7e7e7",
                transition: "0.2s ease",
                "&:hover": {
                  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
                },
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ color: "#FF5A1F" }} />}
                aria-controls={`panel${index}-content`}
                id={`panel${index}-header`}
                sx={{
                  "& .MuiAccordionSummary-content": {
                    fontFamily: "Poppins",
                    fontWeight: 500,
                    fontSize: "18px",
                    color: "#363636",
                  },
                }}
              >
                <Typography>{item.topic}</Typography>
              </AccordionSummary>

              <AccordionDetails
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "15px",
                  lineHeight: "26px",
                  color: "#6b6b6b",
                  borderTop: "1px solid #f1f1f1",
                  pt: 2,
                  px: 2,
                }}
              >
                {item.detail}
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Container>
    </>
  );
};

export default About;
