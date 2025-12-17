import React, { useState } from "react";
import CarDealershipHero from "../components/Hero";
import type { RentalCarCardProps } from "../components/RentalCarCard";
import {
  Box,
  Container,
  FormControl,
  Grid,
  InputLabel,
  NativeSelect,
  Typography,
} from "@mui/material";
import RentalCarCard from "../components/RentalCarCard";
import { gql } from "@apollo/client";
import Loading from "../components/Loading";
import NotFound from "../components/NotFound";
import { useQuery } from "@apollo/client/react";

// -------------------- Interfaces --------------------
interface RentCar_Hero {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  primaryButtonText: string;
  primaryButtonLink: string;
}

interface RentCarsInterface {
  rentCar: {
    RentCar_Hero: RentCar_Hero;
    RentCar_Cards: RentalCarCardProps[];
  };
}

// -------------------- GraphQL Query --------------------
const RENT_QUERY = gql`
  query GetRentCarData {
    rentCar {
      RentCar_Hero {
        id
        title
        subtitle
        description
        imageUrl
        primaryButtonText
        primaryButtonLink
      }
      RentCar_Cards {
        makeModel
        category
        dailyRate
        rateCurrency
        transmission
        seating
        fuelType
        distanceLimit
        isAvailable
        imageUrl
        detailsLink
      }
    }
  }
`;

// -------------------- Component --------------------
const RentCars: React.FC = () => {
  const { loading, error, data } = useQuery<RentCarsInterface>(RENT_QUERY);
  const [SelectCarCategory, SetSelectCarCategory] = useState<string>("All");

  if (loading) return <Loading />;
  if (error)
    return (
      <div style={{ textAlign: "center", color: "red" }}>
        Error: {error.message}
      </div>
    );

  const rentdata = data?.rentCar;
  if (!rentdata) return <NotFound />;

  const { RentCar_Hero, RentCar_Cards } = rentdata;

  const filteredCars =
    SelectCarCategory === "All"
      ? RentCar_Cards
      : RentCar_Cards.filter((car) => car.category === SelectCarCategory);

  return (
    <>
      {/* Hero Section */}
      <CarDealershipHero
        title={RentCar_Hero.title}
        subtitle={RentCar_Hero.subtitle}
        description={RentCar_Hero.description}
        imageUrl={RentCar_Hero.imageUrl}
        primaryButtonText={RentCar_Hero.primaryButtonText}
        primaryButtonLink={RentCar_Hero.primaryButtonLink}
      />

      {/* Select Box */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          mb: 6,
        }}
      >
        <FormControl sx={{ width: 200 }}>
          <InputLabel variant="standard" htmlFor="car-category-select">
            Select Car Category
          </InputLabel>
          <NativeSelect
            value={SelectCarCategory}
            onChange={(e) => SetSelectCarCategory(e.target.value)}
            inputProps={{
              name: "cars",
              id: "car-category-select",
            }}
          >
            <option value="All">All</option>
            <option value="Economy">Economy</option>
            <option value="Premium">Premium</option>
            <option value="Luxury">Luxury</option>
          </NativeSelect>
        </FormControl>
      </Box>

      {/* Rent Cars Section */}
      <Container maxWidth="xl" sx={{ py: 6 }}>
        <Typography
          variant="h3"
          fontWeight="bold"
          gutterBottom
          sx={{ color: "#111827", mb: 4 }}
        >
          Available Rental Fleet
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {filteredCars.map((car, index) => (
            <Grid
              key={index}
              // item
              // xs={12}
              // sm={6}
              // md={4}
              // lg={3}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <RentalCarCard {...car} />
            </Grid>
          ))}
        </Grid>

        {filteredCars.length === 0 && (
          <Box sx={{ textAlign: "center", mt: 8 }}>
            <Typography variant="h5" color="textSecondary">
              No rental vehicles currently match your search criteria.
            </Typography>
          </Box>
        )}
      </Container>
    </>
  );
};

export default RentCars;
