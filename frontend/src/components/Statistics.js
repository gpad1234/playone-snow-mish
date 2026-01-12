import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Paper,
} from '@mui/material';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import StorageIcon from '@mui/icons-material/Storage';
import PetsIcon from '@mui/icons-material/Pets';
import PublicIcon from '@mui/icons-material/Public';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Statistics = ({ stats }) => {
  if (!stats) return null;

  // Prepare chart data for species
  const speciesData = {
    labels: stats.topSpecies?.map(s => s._id) || [],
    datasets: [
      {
        label: 'Behaviors per Species',
        data: stats.topSpecies?.map(s => s.count) || [],
        backgroundColor: 'rgba(46, 125, 50, 0.6)',
        borderColor: 'rgba(46, 125, 50, 1)',
        borderWidth: 1,
      },
    ],
  };

  // Prepare chart data for tags
  const tagData = {
    labels: stats.topTags?.map(t => t._id) || [],
    datasets: [
      {
        label: 'Behaviors by Tag',
        data: stats.topTags?.map(t => t.count) || [],
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)',
          'rgba(255, 159, 64, 0.6)',
        ],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Statistics Dashboard
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
            <StorageIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
            <Typography variant="h4" color="primary">
              {stats.totalBehaviors}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Total Behaviors
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
            <PetsIcon sx={{ fontSize: 48, color: 'secondary.main', mb: 1 }} />
            <Typography variant="h4" color="secondary">
              {stats.uniqueSpecies}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Unique Species
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
            <PublicIcon sx={{ fontSize: 48, color: 'info.main', mb: 1 }} />
            <Typography variant="h4" color="info.main">
              {stats.uniqueSources}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Data Sources
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Charts */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Top Species by Behavior Count
              </Typography>
              <Box sx={{ height: 300 }}>
                <Bar data={speciesData} options={chartOptions} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Behavior Tags Distribution
              </Typography>
              <Box sx={{ height: 300 }}>
                <Doughnut data={tagData} options={chartOptions} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Statistics;
