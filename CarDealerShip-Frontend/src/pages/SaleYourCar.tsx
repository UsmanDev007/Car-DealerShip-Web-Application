import React, { useState } from "react";
import {
  Box,
  TextField,
  Typography,
  Button,
  Grid,
  MenuItem,
  Slider,
  Paper,
  type SnackbarCloseReason,
  IconButton,
  Snackbar,
} from "@mui/material";
import CarDealershipHero from "../components/Hero";
import CloseIcon from "@mui/icons-material/Close";

const SaleYourCar: React.FC = () => {
  const [images, setImages] = useState<File[]>([]);
  const [open, setOpen] = React.useState(false);
  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (
    _event: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason
  ) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };
  const action = (
    <React.Fragment>
      <Button color="secondary" size="small" onClick={handleClose}>
        UNDO
      </Button>
      <IconButton
        size="small"
        aria-label="close"
        color="inherit"
        onClick={handleClose}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </React.Fragment>
  );
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages([...images, ...Array.from(e.target.files)]);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <CarDealershipHero
        title="Selling Your Car Should Be This Easy."
        subtitle="Get a Free, Guaranteed Market Offer in Minutes."
        description="Skip the private sales hassle. We offer instant, competitive valuations based on real-time data and provide same-day payment with zero hidden fees."
        imageUrl={"https://i.postimg.cc/J7BNzjCD/stand-1-299x199-1-png.png"}
        primaryButtonText="Get Instant Valuation"
        primaryButtonLink="#sell-form"
      />

      {/* FORM SECTION */}
      <Box id="sell-form" sx={{ maxWidth: 900, mx: "auto", mt: 8, mb: 10 }}>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 4 }}>
          <Typography variant="h5" fontWeight="bold" mb={3} color="#D90429">
            Personal Details
          </Typography>

          {/* Personal Info */}
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField fullWidth label="Full Name" required />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField fullWidth label="Email" required type="email" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Phone Number"
                required
                type="number"
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField fullWidth label="CNIC" required type="number" />
            </Grid>
          </Grid>

          {/* Car Details */}
          <Typography variant="h5" fontWeight="bold" mt={5} mb={3}  color="#D90429">
            Car Details
          </Typography>

          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField fullWidth label="Make & Model" required />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField fullWidth label="Year" required type="number" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Odometer (Mileage)"
                required
                type="number"
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                select
                fullWidth
                label="Fuel Type"
                defaultValue="Gasoline"
              >
                <MenuItem value="Gasoline">Gasoline</MenuItem>
                <MenuItem value="Diesel">Diesel</MenuItem>
                <MenuItem value="Hybrid">Hybrid</MenuItem>
                <MenuItem value="Electric">Electric</MenuItem>
              </TextField>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                select
                fullWidth
                label="Transmission"
                defaultValue="Automatic"
              >
                <MenuItem value="Automatic">Automatic</MenuItem>
                <MenuItem value="Manual">Manual</MenuItem>
                <MenuItem value="CVT">CVT</MenuItem>
              </TextField>
            </Grid>
          </Grid>

          {/* Car Condition */}
          <Typography variant="h5" fontWeight="bold" mt={5} mb={1}>
            Car Condition
          </Typography>
          <Slider defaultValue={30} valueLabelDisplay="auto" />

          {/* Asking Price */}
          <Typography variant="h6" mt={3}>
            Asking Price ($)
          </Typography>
          <TextField
            fullWidth
            type="number"
            placeholder="Enter your expected price"
          />

          {/* Car Image Upload */}
          <Typography variant="h5" fontWeight="bold" mt={5} mb={2} >
            Upload Car Images
          </Typography>
          <Button variant="contained" component="label" sx={{
              fontSize: 18,
              borderRadius: 2,
              backgroundColor: "#D90429",
              color: "white",
            }}>
            Upload Images
            <input type="file" hidden multiple onChange={handleImageUpload} />
          </Button>

          {/* Preview Thumbnails */}
          <Box mt={2} display="flex" gap={2} flexWrap="wrap">
            {images.map((img, i) => (
              <img
                key={i}
                src={URL.createObjectURL(img)}
                alt="car"
                style={{
                  width: 100,
                  height: 70,
                  borderRadius: 8,
                  objectFit: "cover",
                }}
              />
            ))}
          </Box>

          {/* Additional Notes */}
          <Typography variant="h5" fontWeight="bold" mt={5} mb={2}>
            Additional Notes
          </Typography>
          <TextField
            multiline
            fullWidth
            minRows={4}
            placeholder="Mention scratches, accidents, modifications etc."
          />

          {/* Submit Button */}
          <Button
            variant="contained"
            size="large"
            fullWidth
            sx={{
                mt: 5,
              py: 1.5,
                    fontSize: "1.1rem",
                    boxShadow: "0 4px 14px 0 rgba(0, 6, 14, 0.751)",
                    backgroundColor: "#323232",
                    textTransform:"capitalize"
                  }}
            onClick={handleClick}
          >
            Submit for Valuation
          </Button>
          <Snackbar
            open={open}
            autoHideDuration={3000}
            onClose={handleClose}
            message="Thanks for the Information our Team Will Contact you ASAP!"
            action={action}
          />
        </Paper>
      </Box>
    </div>
  );
};

export default SaleYourCar;
