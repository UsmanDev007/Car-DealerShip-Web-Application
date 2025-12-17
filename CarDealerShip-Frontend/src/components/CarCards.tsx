import React from "react";
import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Box,
  Stack,
  Divider,
  Button,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import LocalGasStationIcon from "@mui/icons-material/LocalGasStation";
import SettingsIcon from "@mui/icons-material/Settings";
import GroupIcon from "@mui/icons-material/Group";
import SpeedIcon from "@mui/icons-material/Speed";
import { useNavigate } from "react-router-dom";

export interface CarCardProps {
  id: string;
  makeModel: string;
  category: string;
  price: number;
  fuelType: string;
  transmission: string;
  seating: number;
  mileage: number;
  imageUrl: string;
  btntitle: string;
  featuers: string;
  history: string;
  version: string;
}

export const CarCards: React.FC<CarCardProps> = ({
  makeModel,
  category,
  price,
  fuelType,
  transmission,
  seating,
  mileage,
  imageUrl,
  btntitle,
  id,
}) => {
  const navigate = useNavigate();
  const handleViewDetails = () => {
  navigate(`/detail/${id}`);
};
  return (
    <Card
      sx={{
        maxWidth: 400,
        width: "100%",
        borderRadius: 4,
        background: "#FFFFFF",
        border: "1px solid #E5E7EB",
        color: "#374151",
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* Header Section */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
          mb={2}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography
              fontWeight="bold"
              sx={{
                color: "#111827",
                fontSize: { xs: "1.25rem", sm: "1.5rem", md: "1.8rem" },

                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {makeModel}
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                color: "#6B7280",
                fontSize: { xs: "0.9rem", sm: "1rem" },
              }}
              mt={-0.5}
            >
              {category}
            </Typography>
          </Box>

          <IconButton
            sx={{
              backgroundColor: "#F3F4F6",
              "&:hover": {
                backgroundColor: "#E5E7EB",
              },
              borderRadius: "50%",
              flexShrink: 0,
            }}
          >
            <FavoriteBorderIcon sx={{ color: "#EF4444" }} />
          </IconButton>
        </Stack>

        {/* Image Section */}
        <Box
          component="img"
          src={imageUrl}
          alt={makeModel}
          sx={{
            width: "100%",
            height: { xs: 150, sm: 180, md: 200 },
            objectFit: "contain",
            borderRadius: 2,
            transition: "transform 0.3s ease-in-out",
            "&:hover": {
              transform: "scale(1.02)",
            },
          }}
        />

        {/* Specs Section */}
        <Stack
          direction="row"
          // spacing={{ xs: 1.5, sm: 2, md: 3 }}
          justifyContent="space-between"
          flexWrap="wrap"
          mt={3}
          mb={3}
        >
          {[
            {
              icon: (
                <LocalGasStationIcon
                  sx={{ color: "#00102b", fontSize: { xs: 18, sm: 20 } }}
                />
              ),
              text: fuelType,
            },
            {
              icon: (
                <SettingsIcon
                  sx={{ color: "#00102b", fontSize: { xs: 18, sm: 20 } }}
                />
              ),
              text: transmission,
            },
            {
              icon: (
                <GroupIcon
                  sx={{ color: "#00102b", fontSize: { xs: 18, sm: 20 } }}
                />
              ),
              text: `${seating} People`,

              sxWrapper: {
                xs: { mt: 1, width: "45%" },
                sm: { mt: 0, width: "auto" },
              },
            },
            {
              icon: (
                <SpeedIcon
                  sx={{ color: "#00102b", fontSize: { xs: 18, sm: 20 } }}
                />
              ),
              text: `${mileage} km`,
              sxWrapper: {
                xs: { mt: 1, width: "45%" },
                sm: { mt: 0, width: "auto" },
              },
            },
          ].map((item, index) => (
            <Stack
              key={index}
              direction="row"
              spacing={0.5}
              alignItems="center"
              sx={item.sxWrapper} // Apply responsive styling here
            >
              {item.icon}
              <Typography
                variant="body2"
                sx={{
                  color: "#6B7280",
                  fontSize: { xs: "0.75rem", sm: "0.875rem" }, // Scale spec text slightly
                }}
              >
                {item.text}
              </Typography>
            </Stack>
          ))}
        </Stack>

        <Divider sx={{ borderColor: "#E5E7EB" }} />

        {/* Footer */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mt={2}
        >
          {/* 5. Responsive Typography for Price */}
          <Typography
            fontWeight="bold"
            sx={{
              color: "#111827",
              fontSize: { xs: "1.1rem", sm: "1.25rem", md: "1.5rem" }, // Scale price text
            }}
          >
            ${price?.toLocaleString("en-US")}
          </Typography>

          <Stack direction="row" spacing={1}>
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#DB2D2E",
                color: "#fff",
                textTransform: "none",
                fontWeight: "bold",
                borderRadius: 2,
                // Shrink padding on small screens
                padding: { xs: "6px 12px", sm: "8px 16px" },
              }}
              onClick={handleViewDetails}
            >
              {btntitle}
            </Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};
