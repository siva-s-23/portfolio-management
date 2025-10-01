import React from "react";
import { Box, Typography } from "@mui/material";

const NotFound: React.FC = () => (
  <Box sx={{ textAlign: "center", mt: 10 }}>
    <Typography variant="h2" color="error">
      404 - Page Not Found
    </Typography>
    <Typography variant="body1" sx={{ mt: 2 }}>
      The page you are looking for does not exist.
    </Typography>
  </Box>
);

export default NotFound;
