import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  CircularProgress,
  Chip,
  Stack,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { scrapeAPI } from '../services/api';

const ScrapeForm = ({ onScrapeComplete }) => {
  const [urls, setUrls] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // Predefined sample URLs
  const sampleUrls = [
    'https://www.nationalgeographic.com/animals',
    'https://www.scientificamerican.com/biology',
    'https://www.nature.com/subjects/animal-behaviour',
  ];

  const handleScrape = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const urlArray = urls
        .split('\n')
        .map(url => url.trim())
        .filter(url => url.length > 0);

      if (urlArray.length === 0) {
        setError('Please enter at least one URL');
        setLoading(false);
        return;
      }

      const response = await scrapeAPI.scrapeUrls(urlArray);
      setResult(response.data);
      
      if (onScrapeComplete) {
        onScrapeComplete();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to scrape URLs');
    } finally {
      setLoading(false);
    }
  };

  const handleUseSample = () => {
    setUrls(sampleUrls.join('\n'));
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Scrape Animal Behavior Data
        </Typography>
        <Typography variant="body2" color="text.secondary" paragraph>
          Enter URLs of websites to scrape for animal behavior information. One URL per line.
        </Typography>

        <Box sx={{ mb: 2 }}>
          <Stack direction="row" spacing={1}>
            {sampleUrls.map((url, index) => (
              <Chip
                key={index}
                label={new URL(url).hostname}
                size="small"
                onClick={() => setUrls(urls + (urls ? '\n' : '') + url)}
              />
            ))}
          </Stack>
        </Box>

        <TextField
          fullWidth
          multiline
          rows={6}
          variant="outlined"
          placeholder="https://example.com/animal-behavior&#10;https://nature.com/wolves"
          value={urls}
          onChange={(e) => setUrls(e.target.value)}
          disabled={loading}
          sx={{ mb: 2 }}
        />

        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="contained"
            startIcon={loading ? <CircularProgress size={20} /> : <SearchIcon />}
            onClick={handleScrape}
            disabled={loading}
          >
            {loading ? 'Scraping...' : 'Start Scraping'}
          </Button>
          <Button
            variant="outlined"
            onClick={handleUseSample}
            disabled={loading}
          >
            Use Sample URLs
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}

        {result && (
          <Alert 
            severity={result.success ? 'success' : 'warning'} 
            sx={{ mt: 2 }}
          >
            {result.message} - Found {result.count} behaviors
          </Alert>
        )}
      </CardContent>
    </Card>
  );
};

export default ScrapeForm;
