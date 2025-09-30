import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Link,
  IconButton,
} from "@mui/material";
import { OpenInNew as OpenInNewIcon } from "@mui/icons-material";

const blogPosts = [
  {
    date: "Apr 18, 2024",
    title: "CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund",
    snippet:
      "We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions. We want to take advantage of the current higher rates to further increase the duration of the Gilt funds we hold. Read more...",
  },
  {
    date: "Apr 05, 2024",
    title: "Craftsman Automation: Poised for Growth Amid Temporary Headwinds",
    snippet:
      "Unlock this post by trail. Craftsman Automation excels in making precise parts for cars and machines. Amidst temporary headwinds, looks resilient with a focus on growth and innovation....",
  },
  {
    date: "Apr 03, 2024",
    title:
      "The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review",
    snippet:
      "FY24 brought us a 42% gain in our Capitalmind Focused portfolio, gently outperforming the Nifty's 29%. It's been a bit of a rollercoaster, especially these last few months, but that's part of the equity investing. It's like having a compass...",
  },
  {
    date: "Mar 27, 2024",
    title: "A Small CAD for India, Yet Again",
    snippet:
      "Yet again, India's Current Account Deficit is a mere 10 bn in the quarter (Dec 2023), less than levels more than a decade back, and less than 2017-18 too. Why net of gold? It's not really a current account import...",
  },
  {
    date: "Mar 25, 2024",
    title: "Poonawalla Fincorp: One right step at a time",
    snippet:
      "There are some winning patterns in investing that keep repeating. One such pattern is when a big company buys a struggling company, fixes old problems, and brings in new leaders to grow the business. This way has often led to...",
  },
  {
    date: "Mar 18, 2024",
    title: "CM Focused: Reducing our allocation to smallcaps & increasing cash",
    snippet:
      "In the last few days, we have seen increased volatility in the mid and small-cap sectors due to regulatory actions including restrictions on inflows into mid and...",
  },
];

const Home: React.FC = () => {
  return (
    <Box>
      <Typography variant="h1" sx={{ mb: 4 }}>
        Home
      </Typography>

      {/* Introductory Cards */}
      <Grid container spacing={3} sx={{ mb: 6 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: "100%", position: "relative" }}>
            <CardContent>
              <IconButton
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  color: "#4CAF50",
                }}
              >
                <OpenInNewIcon />
              </IconButton>
              <Typography variant="h3" sx={{ mb: 1, pr: 4 }}>
                Get started
              </Typography>
              <Typography variant="body1" sx={{ color: "#333333" }}>
                Read our getting started guide to get the most out of your
                Capitalmind subscription.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: "100%", position: "relative" }}>
            <CardContent>
              <IconButton
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  color: "#4CAF50",
                }}
              >
                <OpenInNewIcon />
              </IconButton>
              <Typography variant="h3" sx={{ mb: 1, pr: 4 }}>
                Community
              </Typography>
              <Typography variant="body1" sx={{ color: "#333333" }}>
                Join the conversation on our exclusive community on Slack for
                Capitalmind Premium subscribers
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: "100%", position: "relative" }}>
            <CardContent>
              <IconButton
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  color: "#4CAF50",
                }}
              >
                <OpenInNewIcon />
              </IconButton>
              <Typography variant="h3" sx={{ mb: 1, pr: 4 }}>
                Visit website
              </Typography>
              <Typography variant="body1" sx={{ color: "#333333" }}>
                Keep up with our latest content on our website
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Latest Posts Section */}
      <Typography variant="h2" sx={{ mb: 3 }}>
        Latest Posts
      </Typography>

      <Grid container spacing={3}>
        {blogPosts.map((post, index) => (
          <Grid size={{ xs: 12, md: 6 }} key={index}>
            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" sx={{ color: "#616161", mb: 1 }}>
                {post.date}
              </Typography>
              <Typography variant="h3" sx={{ mb: 1, fontWeight: 600 }}>
                {post.title}
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "#333333", mb: 2, lineHeight: 1.6 }}
              >
                {post.snippet}
              </Typography>
              <Link
                href="#"
                sx={{
                  color: "#4CAF50",
                  textDecoration: "none",
                  fontWeight: 500,
                  "&:hover": {
                    textDecoration: "underline",
                  },
                }}
              >
                Read full post
              </Link>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Home;
