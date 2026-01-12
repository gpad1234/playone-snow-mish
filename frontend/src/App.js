import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  AppBar,
  Toolbar,
  ThemeProvider,
  createTheme,
  CssBaseline,
} from '@mui/material';
import PetsIcon from '@mui/icons-material/Pets';
import BehaviorList from './components/BehaviorList';
import ScrapeForm from './components/ScrapeForm';
import Statistics from './components/Statistics';
import FilterPanel from './components/FilterPanel';
import { behaviorAPI } from './services/api';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2e7d32',
    },
    secondary: {
      main: '#ff6f00',
    },
  },
});

function App() {
  const [behaviors, setBehaviors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    species: '',
    tag: '',
    page: 1,
    limit: 20,
  });
  const [stats, setStats] = useState(null);

  // Fetch behaviors
  const fetchBehaviors = async () => {
    setLoading(true);
    try {
      const response = await behaviorAPI.getAllBehaviors(filters);
      setBehaviors(response.data.behaviors);
    } catch (error) {
      console.error('Error fetching behaviors:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch statistics
  const fetchStatistics = async () => {
    try {
      const response = await behaviorAPI.getStatistics();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching statistics:', error);
    }
  };

  useEffect(() => {
    fetchBehaviors();
  }, [filters]);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters, page: 1 });
  };

  const handleScrapeComplete = () => {
    fetchBehaviors();
    fetchStatistics();
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <PetsIcon sx={{ mr: 2 }} />
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Animal Behavior AI - Web Data Retrieval System
            </Typography>
          </Toolbar>
        </AppBar>

        <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
          {/* Statistics Dashboard */}
          {stats && <Statistics stats={stats} />}

          {/* Scrape Form */}
          <Box sx={{ mt: 4 }}>
            <ScrapeForm onScrapeComplete={handleScrapeComplete} />
          </Box>

          {/* Filter Panel */}
          <Box sx={{ mt: 4 }}>
            <FilterPanel 
              filters={filters} 
              onFilterChange={handleFilterChange}
            />
          </Box>

          {/* Behavior List */}
          <Box sx={{ mt: 4 }}>
            <BehaviorList 
              behaviors={behaviors} 
              loading={loading}
              onRefresh={fetchBehaviors}
            />
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
