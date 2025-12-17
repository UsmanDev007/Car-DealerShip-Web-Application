import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Box, Typography, CircularProgress, Divider } from "@mui/material";
import { useQuery } from "@apollo/client/react";
import { EXPLORE_QUERY, type ExploreInterface } from "./Explore";
import CarDealershipHero from "../components/Hero";
const Detail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { loading, error, data } = useQuery<ExploreInterface>(EXPLORE_QUERY);
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, []);
  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Typography color="error" align="center">
        Error: {error.message}
      </Typography>
    );

  const car = data?.explore?.Car_Cards?.find((item) => item.id === id);

  if (!car)
    return (
      <Typography align="center" mt={5}>
        Car not found.
      </Typography>
    );

  return (
    <>
      <CarDealershipHero
        title={car.makeModel}
        subtitle="Certified Quality. Unbeatable Value. Drive Home Today."
        description="This meticulously inspected vehicle comes with our **Guaranteed Market Pricing**, a comprehensive warranty, and transparent, zero-fee financing options. See why our customers rate us #1."
        imageUrl={car.imageUrl}
        primaryButtonText="BUY NOW"
        primaryButtonLink="#get-price-form"
      />
      <Box
        sx={{
          p: { xs: 3, md: 6 },
          borderRadius: 2, 
        }}
      >
        <Typography
          variant="h3"
          fontWeight="bold"
          gutterBottom
          color="primary.main"
        >
          {car.makeModel}
        </Typography>
        {/* Features Section */}
        <Typography variant="h5" fontWeight="medium" sx={{ mt: 4, mb: 1 }}>
          Key Features
        </Typography>
        <Typography
          sx={{
            mb: 3,
            color: "text.secondary",
            borderLeft: "4px solid",
            borderColor: "divider",
            pl: 2, 
          }}
        >
          {car.featuers}
        </Typography>
        <Divider sx={{ my: 4 }} /> 

        <Typography variant="h5" fontWeight="medium" sx={{ mb: 1 }}>
          Vehicle History
        </Typography>
        <Typography sx={{ color: "text.secondary" }}>{car.history}</Typography>
      </Box>
    </>
  );
};

export default Detail;
