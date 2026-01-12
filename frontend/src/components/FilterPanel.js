import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Autocomplete,
  Grid,
  Box,
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import { behaviorAPI } from '../services/api';

const FilterPanel = ({ filters, onFilterChange }) => {
  const [speciesList, setSpeciesList] = useState([]);

  useEffect(() => {
    fetchSpeciesList();
  }, []);

  const fetchSpeciesList = async () => {
    try {
      const response = await behaviorAPI.getSpeciesList();
      setSpeciesList(response.data);
    } catch (error) {
      console.error('Error fetching species list:', error);
    }
  };

  const handleSpeciesChange = (event, value) => {
    onFilterChange({ species: value || '' });
  };

  const handleTagChange = (event) => {
    onFilterChange({ tag: event.target.value });
  };

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <FilterListIcon sx={{ mr: 1 }} color="primary" />
          <Typography variant="h6">
            Filter Behaviors
          </Typography>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Autocomplete
              options={speciesList}
              value={filters.species || null}
              onChange={handleSpeciesChange}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Filter by Species"
                  placeholder="Select a species"
                  variant="outlined"
                />
              )}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Filter by Tag"
              placeholder="e.g., hunting, social"
              value={filters.tag || ''}
              onChange={handleTagChange}
              variant="outlined"
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default FilterPanel;
