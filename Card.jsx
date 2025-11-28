import React from "react";
import {
  Card,
  Avatar,
  Typography,
  Button,
  Box,
  Grid
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";

export default function ProfileCardFullScreen() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",       // Full screen height
        width: "100vw",        // Full screen width
        bgcolor: "linear-gradient(to right, #e0f7fa, #e1bee7)", // Nice background
      }}
    >
      <Card
        sx={{
          maxWidth: 900,   // Card width
          width: "90%",    // Responsive width
          borderRadius: 4,
          boxShadow: 6,
          p: 4,
          bgcolor: "white", // Card stays white
        }}
      >
        <Grid container spacing={4} alignItems="center">
          {/* Left Side - Avatar */}
          <Grid item>
            <Avatar
              src="c:\Users\ACER\OneDrive\Pictures\Saved Pictures\profile.png" // Replace with your image
              sx={{ width: 120, height: 120 }}
            />
          </Grid>

          {/* Middle - Details */}
          <Grid item xs>
            <Typography variant="h5" sx={{ fontWeight: "bold" }}>
              D.venkata ramana
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              Student
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={6} sx={{ display: "flex", alignItems: "center" }}>
                <EmailIcon sx={{ mr: 1, color: "primary.main" }} />
                <Typography variant="body1">ramana@gmail.com</Typography>
              </Grid>
              <Grid item xs={6} sx={{ display: "flex", alignItems: "center" }}>
                <PhoneIcon sx={{ mr: 1, color: "primary.main" }} />
                <Typography variant="body1">+91 9676434596</Typography>
              </Grid>
              <Grid item xs={6} sx={{ display: "flex", alignItems: "center" }}>
                <LocationOnIcon sx={{ mr: 1, color: "primary.main" }} />
                <Typography variant="body1">vaddeswaram, Vijayawada</Typography>
              </Grid>
              <Grid item xs={6} sx={{ display: "flex", alignItems: "center" }}>
                <CalendarTodayIcon sx={{ mr: 1, color: "primary.main" }} />
                <Typography variant="body1">Joined july 2024</Typography>
              </Grid>
            </Grid>
          </Grid>

          {/* Right Side - Buttons */}
          <Grid item>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Button variant="outlined" color="primary">
                Edit Profile
              </Button>
              <Button variant="contained" color="secondary">
                Share
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Card>
    </Box>
  );
}
