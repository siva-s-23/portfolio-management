import React from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TextField,
  Link,
  Grid,
} from "@mui/material";
import { Download as DownloadIcon } from "@mui/icons-material";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

// Sample data for the charts
const equityData = [
  { date: "2019-01-01", focused: 100, nifty50: 100 },
  { date: "2019-06-01", focused: 105, nifty50: 102 },
  { date: "2020-01-01", focused: 120, nifty50: 115 },
  { date: "2020-06-01", focused: 95, nifty50: 90 },
  { date: "2021-01-01", focused: 140, nifty50: 120 },
  { date: "2021-06-01", focused: 160, nifty50: 135 },
  { date: "2022-01-01", focused: 180, nifty50: 150 },
  { date: "2022-06-01", focused: 170, nifty50: 140 },
  { date: "2023-01-01", focused: 200, nifty50: 160 },
  { date: "2023-06-01", focused: 220, nifty50: 175 },
  { date: "2024-01-01", focused: 250, nifty50: 190 },
  { date: "2024-04-24", focused: 290, nifty50: 205 },
];

const drawdownData = [
  { date: "2019-01-01", drawdown: 0 },
  { date: "2019-06-01", drawdown: -2 },
  { date: "2020-01-01", drawdown: -5 },
  { date: "2020-06-01", drawdown: -25 },
  { date: "2021-01-01", drawdown: -10 },
  { date: "2021-06-01", drawdown: -8 },
  { date: "2022-01-01", drawdown: -12 },
  { date: "2022-06-01", drawdown: -20 },
  { date: "2023-01-01", drawdown: -15 },
  { date: "2023-06-01", drawdown: -10 },
  { date: "2024-01-01", drawdown: -8 },
  { date: "2024-04-24", drawdown: -5 },
];

const performanceData = [
  {
    name: "Focused",
    ytd: -1.7,
    d1: 0.1,
    w1: 2.9,
    m1: 7.6,
    m3: 2.2,
    m6: 10.1,
    y1: 43.5,
    y3: 23.9,
    y5: 22.5,
    dd: -2.8,
    maxdd: -40.3,
  },
  {
    name: "NIFTY50",
    ytd: 3.1,
    d1: 0.1,
    w1: 1.1,
    m1: 1.4,
    m3: 4.4,
    m6: 16.2,
    y1: 26.2,
    y3: 16.0,
    y5: 14.5,
    dd: -1.5,
    maxdd: -38.4,
  },
];

const Portfolio: React.FC = () => {
  return (
    <Box>
      <Typography variant="h1" sx={{ mb: 4 }}>
        Portfolios
      </Typography>

      {/* Trailing Returns Section */}
      <Box sx={{ mb: 6 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h2">Trailing Returns</Typography>
          <IconButton sx={{ color: "#4CAF50" }}>
            <DownloadIcon />
          </IconButton>
        </Box>

        <TableContainer
          component={Paper}
          sx={{ boxShadow: "none", border: "1px solid #E0E0E0" }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#F5F5F5" }}>
                <TableCell sx={{ fontWeight: 600 }}>NAME</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>
                  YTD
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>
                  1D
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>
                  1W
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>
                  1M
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>
                  3M
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>
                  6M
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>
                  1Y
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>
                  3Y
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>
                  5Y
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>
                  DD
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>
                  MAXDD
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {performanceData.map((row) => (
                <TableRow key={row.name}>
                  <TableCell sx={{ fontWeight: 600 }}>{row.name}</TableCell>
                  <TableCell
                    align="right"
                    sx={{ color: row.ytd < 0 ? "#f44336" : "#333333" }}
                  >
                    {row.ytd > 0 ? "+" : ""}
                    {row.ytd}%
                  </TableCell>
                  <TableCell align="right">{row.d1}%</TableCell>
                  <TableCell align="right">{row.w1}%</TableCell>
                  <TableCell align="right">{row.m1}%</TableCell>
                  <TableCell align="right">{row.m3}%</TableCell>
                  <TableCell align="right">{row.m6}%</TableCell>
                  <TableCell align="right">{row.y1}%</TableCell>
                  <TableCell align="right">{row.y3}%</TableCell>
                  <TableCell align="right">{row.y5}%</TableCell>
                  <TableCell
                    align="right"
                    sx={{ color: row.dd < 0 ? "#f44336" : "#333333" }}
                  >
                    {row.dd}%
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{ color: row.maxdd < 0 ? "#f44336" : "#333333" }}
                  >
                    {row.maxdd}%
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Typography
          variant="caption"
          sx={{ color: "#616161", mt: 1, display: "block" }}
        >
          Note: Returns above 1 year are annualised.
        </Typography>
      </Box>

      {/* Equity Curve Section */}
      <Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Typography variant="h2">Equity curve</Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
          <Typography variant="body2" sx={{ color: "#616161" }}>
            Live since 2019-01-01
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
            Reset
          </Link>
        </Box>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid size={{ xs: 6 }}>
            <TextField
              label="From date"
              value="2019-01-01"
              size="small"
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid size={{ xs: 6 }}>
            <TextField
              label="To date"
              value="2024-04-24"
              size="small"
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
        </Grid>

        {/* Equity Curve Chart */}
        <Box sx={{ height: 300, mb: 4 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={equityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12 }}
                tickFormatter={(value) =>
                  new Date(value).toLocaleDateString("en-US", {
                    month: "short",
                    year: "2-digit",
                  })
                }
              />
              <YAxis domain={[0, 350]} tick={{ fontSize: 12 }} tickCount={8} />
              <Tooltip
                labelFormatter={(value) => new Date(value).toLocaleDateString()}
                formatter={(value, name) => [
                  `${value}`,
                  name === "focused" ? "Focused" : "NIFTY50",
                ]}
              />
              <Line
                type="monotone"
                dataKey="focused"
                stroke="#4CAF50"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="nifty50"
                stroke="#2196F3"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>

        {/* Drawdown Chart */}
        <Box sx={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={drawdownData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12 }}
                tickFormatter={(value) =>
                  new Date(value).toLocaleDateString("en-US", {
                    month: "short",
                    year: "2-digit",
                  })
                }
              />
              <YAxis domain={[-40, 0]} tick={{ fontSize: 12 }} tickCount={5} />
              <Tooltip
                labelFormatter={(value) => new Date(value).toLocaleDateString()}
                formatter={(value) => [`${value}%`, "Drawdown"]}
              />
              <Area
                type="monotone"
                dataKey="drawdown"
                stroke="#f44336"
                fill="#f44336"
                fillOpacity={0.3}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      </Box>
    </Box>
  );
};

export default Portfolio;
