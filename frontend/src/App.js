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
  Button,
  IconButton,
  Menu,
  MenuItem,
} from '@mui/material';
import PetsIcon from '@mui/icons-material/Pets';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import BehaviorList from './components/BehaviorList';
import ScrapeForm from './components/ScrapeForm';
import Statistics from './components/Statistics';
import FilterPanel from './components/FilterPanel';
import AuthPage from './components/AuthPage';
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
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [behaviors, setBehaviors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    species: '',
    tag: '',
    page: 1,
    limit: 20,
  });
  const [stats, setStats] = useState(null);

  // Check if user is already logged in on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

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
    if (isAuthenticated) {
      fetchBehaviors();
    }
  }, [filters, isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchStatistics();
    }
  }, [isAuthenticated]);

  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters, page: 1 });
  };

  const handleScrapeComplete = () => {
    fetchBehaviors();
    fetchStatistics();
  };

  const handleLoginSuccess = (userData, token) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsAuthenticated(false);
    setAnchorEl(null);
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthPage onLoginSuccess={handleLoginSuccess} />
      </ThemeProvider>
    );
  }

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
            
            {/* User Menu */}
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography variant="body1" sx={{ mr: 2 }}>
                {user?.username}
              </Typography>
              <IconButton
                color="inherit"
                onClick={handleMenuOpen}
              >
                <AccountCircleIcon />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
              >
                <MenuItem disabled>
                  <Typography variant="body2" color="text.secondary">
                    {user?.email}
                  </Typography>
                </MenuItem>
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </Menu>
            </Box>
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
