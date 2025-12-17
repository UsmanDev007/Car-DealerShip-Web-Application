import {
  Box,
  FormControl,
  Grid,
  InputLabel,
  NativeSelect,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import { CarCards } from "../components/CarCards";
import CarDealershipHero from "../components/Hero";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import Loading from "../components/Loading";
import NotFound from "../components/NotFound";

interface Explore_Hero {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  primaryButtonText: string;
  primaryButtonLink: string;
}

interface Car_Cards {
  id: string;
  makeModel: string;
  category: string;
  price: number;
  fuelType: string;
  transmission: string;
  seating: number;
  mileage: number;
  imageUrl: string;
  featuers: string;
  history: string;
  version: string; 
}

export interface ExploreInterface {
  explore: {
    Explore_Hero: Explore_Hero;
    Car_Cards: Car_Cards[];
  };
}

// ✅ GraphQL query
export const EXPLORE_QUERY = gql`
  query {
    explore {
      Explore_Hero {
        id
        title
        subtitle
        description
        imageUrl
        primaryButtonText
        primaryButtonLink
      }
      Car_Cards {
        id
        makeModel
        category
        price
        fuelType
        transmission
        seating
        mileage
        imageUrl
        featuers
        history
        version
      }
    }
  }
`;

const Explore: React.FC = () => {
  const { loading, error, data } = useQuery<ExploreInterface>(EXPLORE_QUERY);
  const [selectedVersion, setSelectedVersion] = useState<string>("All");

  if (loading) return <Loading />;
  if (error)
    return (
      <div style={{ textAlign: "center", color: "red" }}>
        Error: {error.message}
      </div>
    );

  const exploredata = data?.explore;
  if (!exploredata) return <NotFound />;

  const { Explore_Hero, Car_Cards } = exploredata;
 
  const filteredCars =
    selectedVersion === "All"
      ? Car_Cards
      : Car_Cards.filter((car) => car.version === selectedVersion);

  return (
    <div style={{ padding: "2rem" }}>
      {/* ✅ Hero Section */}
      {Explore_Hero && (
        <CarDealershipHero
          title={Explore_Hero.title}
          subtitle={Explore_Hero.subtitle}
          description={Explore_Hero.description}
          imageUrl={Explore_Hero.imageUrl}
          primaryButtonText={Explore_Hero.primaryButtonText}
          primaryButtonLink={Explore_Hero.primaryButtonLink}
        />
      )}

      {/* ✅ Select Version Filter */}
      <Box sx={{ my: 3, maxWidth: 300, mx: "auto" }}>
        <FormControl fullWidth>
          <InputLabel variant="standard" htmlFor="version-select">
            Select Version
          </InputLabel>
          <NativeSelect
            value={selectedVersion}
            onChange={(e) => setSelectedVersion(e.target.value)}
            inputProps={{
              name: "version",
              id: "version-select",
            }}
          >
            <option value="All">All</option>
            <option value="New">New</option>
            <option value="Used">Used</option>
          </NativeSelect>
        </FormControl>
      </Box>
      <Box sx={{ mt: 4 }}>
        <Grid container spacing={3} justifyContent="center">
          {filteredCars.length > 0 ? (
            filteredCars.map((car) => (
              <Grid 
              // item xs={12} sm={6} md={4} lg={4} 
              key={car.id}
              >
                <CarCards
                  id={car.id}
                  makeModel={car.makeModel}
                  category={car.category}
                  price={car.price}
                  fuelType={car.fuelType}
                  transmission={car.transmission}
                  seating={car.seating}
                  mileage={car.mileage}
                  imageUrl={car.imageUrl}
                  featuers={car.featuers}
                  history={car.history}
                  version={car.version}
                  btntitle="View Detail"
                />
              </Grid>
            ))
          ) : (
            <Grid size={{ xs: 12 }}>
              {" "}
              <Typography variant="body1" align="center" color="textSecondary">
                No cars found for this version.
              </Typography>
            </Grid>
          )}
        </Grid>
      </Box>
    </div>
  );
};

export default Explore;
