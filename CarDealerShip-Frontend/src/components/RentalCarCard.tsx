import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Stack,
  Divider,
  Button,
} from '@mui/material';

import LocalGasStationIcon from '@mui/icons-material/LocalGasStation';
import SettingsIcon from '@mui/icons-material/Settings';
import GroupIcon from '@mui/icons-material/Group';
import SpeedIcon from '@mui/icons-material/Speed'; 
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'; 
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
export interface RentalCarCardProps {
  makeModel: string;
  category: string;
  imageUrl: string;
  dailyRate: number;
  rateCurrency: string;
  minRentalDays: number;
  transmission: string;
  seating: number;
  fuelType: string;
  distanceLimit: string;
  isAvailable: boolean;
  detailsLink: string;
}

const RentalCarCard: React.FC<RentalCarCardProps> = ({
  makeModel,
  category,
  dailyRate,
  rateCurrency,
  transmission,
  seating,
  fuelType,
  distanceLimit,
  isAvailable,
  imageUrl,
  detailsLink,
}) => {
  

  const ACCENT_COLOR = '#DB2D2E'; 
  const BORDER_COLOR = '#E5E7EB';
  const TEXT_DARK = '#111827';
  const TEXT_MUTED = '#6B7280';
  const STATUS_COLOR = isAvailable ? '#10B981' : '#EF4444'; 

  // Specs array tailored for rental car details
  const specs = [
    {
      icon: <LocalGasStationIcon />,
      text: fuelType,
    },
    {
      icon: <SettingsIcon />,
      text: transmission,
    },
    {
      icon: <GroupIcon />,
      text: `${seating} Seats`,
    },
    {
      icon: <SpeedIcon />,
      text: distanceLimit,
    },
  ];

  return (
    <Card
      sx={{
        maxWidth: 400,
        width: '100%',
        borderRadius: 4,
        background: "#FFFFFF",
        border: `1px solid ${BORDER_COLOR}`,
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* Header Section (Title, Category, Status) */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
          mb={2}
        >
          <Box sx={{ minWidth: 0 }}>
            {/* Model Name */}
            <Typography
              fontWeight="bold"
              sx={{
                color: TEXT_DARK,
                fontSize: { xs: '1.3rem', sm: '1.5rem' },
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {makeModel}
            </Typography>
            {/* Category */}
            <Typography variant="subtitle1" sx={{ color: TEXT_MUTED }} mt={-0.5}>
              {category}
            </Typography>
          </Box>

          {/* Availability Status */}
          <Stack direction="row" spacing={0.5} alignItems="center" sx={{ flexShrink: 0 }}>
            {isAvailable ? (
              <CheckCircleOutlineIcon sx={{ color: STATUS_COLOR, fontSize: 18 }} />
            ) : (
              <CancelOutlinedIcon sx={{ color: STATUS_COLOR, fontSize: 18 }} />
            )}
            <Typography 
              variant="body2" 
              fontWeight="bold"
              sx={{ color: STATUS_COLOR, fontSize: { xs: '0.75rem', sm: '0.85rem' } }}
            >
              {isAvailable ? 'Available' : 'Unavailable'}
            </Typography>
          </Stack>
        </Stack>

        {/* Image */}
        <Box
          component="img"
          src={imageUrl}
          alt={makeModel}
          sx={{
            width: "100%",
            height: { xs: 150, sm: 180, md: 200 },
            objectFit: "contain",
            borderRadius: 2,
            mb: 1,
          }}
        />

        {/* Specs (Fuel, Transmission, Seating, Limit) */}
        <Stack 
          direction="row" 
          // spacing={{ xs: 1.5, sm: 2, md: 3 }} 
          justifyContent="space-between" 
          alignItems="center"
          flexWrap="wrap" 
          mt={3} 
          mb={3}
        >
          {specs.map((item, index) => (
            <Stack
              key={index}
              direction="row"
              spacing={0.5}
              alignItems="center"
              // Force specs onto two lines on extra small screens
              sx={{ xs: { mt: index >= 2 ? 1.5 : 0, width: '45%' }, sm: { mt: 0, width: 'auto' } }}
            >
              {React.cloneElement(item.icon, { sx: { color: TEXT_DARK, fontSize: { xs: 18, sm: 20 } } })}
              <Typography 
                variant="body2" 
                sx={{ 
                  color: TEXT_MUTED,
                  fontSize: { xs: '0.75rem', sm: '0.875rem' }
                }}
              >
                {item.text}
              </Typography>
            </Stack>
          ))}
        </Stack>

        <Divider sx={{ borderColor: BORDER_COLOR }} />

        {/* Footer (Price and Button) */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mt={2}
        >
          {/* Daily Price */}
          <Stack direction="column" alignItems="flex-start" spacing={-0.5}>
              <Typography fontWeight="bold" sx={{ color: TEXT_DARK, fontSize: { xs: '1.4rem', sm: '1.8rem' } }}>
                {rateCurrency}{dailyRate.toLocaleString("en-US")}
              </Typography>
              <Typography variant="body2" sx={{ color: TEXT_MUTED, fontSize: { xs: '0.8rem', sm: '0.9rem' } }}>
                / Day
              </Typography>
          </Stack>


          {/* Action Button */}
          <Button
            variant="contained"
            href={detailsLink}
            disabled={!isAvailable}
            sx={{
              backgroundColor: ACCENT_COLOR,
              color: "#fff",
              textTransform: "none",
              fontWeight: "bold",
              borderRadius: 2,
              padding: { xs: '8px 16px', sm: '10px 20px' },
              '&:hover': {
                backgroundColor: '#c4282a' 
              }
            }}
          >
            {isAvailable ? 'Book Now' : 'Check Availability'}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default RentalCarCard;