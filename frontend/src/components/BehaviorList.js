import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
  Chip,
  Box,
  CircularProgress,
  Button,
  Divider,
  Stack,
  Paper,
  Tooltip,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import PetsIcon from '@mui/icons-material/Pets';
import PublicIcon from '@mui/icons-material/Public';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import HomeIcon from '@mui/icons-material/Home';
import FavoriteIcon from '@mui/icons-material/Favorite';
import GroupsIcon from '@mui/icons-material/Groups';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';

const BehaviorList = ({ behaviors, loading, onRefresh }) => {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!behaviors || behaviors.length === 0) {
    return (
      <Card>
        <CardContent>
          <Typography variant="h6" color="text.secondary" align="center">
            No animal behaviors found. Start by scraping some URLs!
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5">
            Animal Behaviors ({behaviors.length})
          </Typography>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={onRefresh}
          >
            Refresh
          </Button>
        </Box>

        <List>
          {behaviors.map((behavior, index) => (
            <React.Fragment key={behavior._id}>
              <ListItem alignItems="flex-start">
                <Paper elevation={2} sx={{ width: '100%', p: 2 }}>
                  <Stack spacing={2}>
                    {/* Header */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <PetsIcon color="primary" />
                        <Typography variant="h6" color="primary">
                          {behavior.species}
                        </Typography>
                      </Box>
                      <Chip 
                        label={`Confidence: ${(behavior.confidence * 100).toFixed(0)}%`}
                        color={behavior.confidence > 0.7 ? 'success' : 'warning'}
                        size="small"
                      />
                    </Box>

                    {/* Behavior Description */}
                    <Typography variant="body1" fontWeight="bold">
                      {behavior.behavior}
                    </Typography>

                    {/* Context */}
                    {behavior.context && (
                      <Typography variant="body2" color="text.secondary">
                        Context: {behavior.context}
                      </Typography>
                    )}

                    {/* Five Domains Model */}
                    {behavior.fiveDomains && (
                      <Box sx={{ bgcolor: 'grey.50', p: 2, borderRadius: 1 }}>
                        <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                          Five Domains Model Analysis
                        </Typography>
                        
                        {/* Primary Domain */}
                        {behavior.fiveDomains.primaryDomain && (
                          <Box sx={{ mb: 1 }}>
                            <Chip 
                              label={`Domain: ${behavior.fiveDomains.primaryDomain}`}
                              color="primary"
                              size="small"
                              sx={{ fontWeight: 'bold' }}
                            />
                          </Box>
                        )}

                        <Stack spacing={0.5}>
                          {/* Nutrition */}
                          {behavior.fiveDomains.nutritionIndicators && (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Tooltip title="Nutrition Domain">
                                <RestaurantIcon fontSize="small" color="action" />
                              </Tooltip>
                              <Typography variant="caption">
                                {behavior.fiveDomains.nutritionIndicators.join(', ')}
                              </Typography>
                            </Box>
                          )}

                          {/* Environment */}
                          {behavior.fiveDomains.environmentIndicators && (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Tooltip title="Environment Domain">
                                <HomeIcon fontSize="small" color="action" />
                              </Tooltip>
                              <Typography variant="caption">
                                {behavior.fiveDomains.environmentIndicators.join(', ')}
                              </Typography>
                            </Box>
                          )}

                          {/* Health */}
                          {behavior.fiveDomains.healthIndicators && (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Tooltip title="Health Domain">
                                <FavoriteIcon fontSize="small" color="error" />
                              </Tooltip>
                              <Typography variant="caption">
                                {behavior.fiveDomains.healthIndicators.join(', ')}
                              </Typography>
                            </Box>
                          )}

                          {/* Behavioral Interaction */}
                          {behavior.fiveDomains.behavioralInteractionType && (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Tooltip title="Behavioral Interaction">
                                <GroupsIcon fontSize="small" color="action" />
                              </Tooltip>
                              <Typography variant="caption">
                                Interaction: {behavior.fiveDomains.behavioralInteractionType}
                              </Typography>
                            </Box>
                          )}

                          {/* Mental State */}
                          {behavior.fiveDomains.mentalStateIndicators && (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Tooltip title="Mental State Domain">
                                <SentimentSatisfiedAltIcon fontSize="small" color="success" />
                              </Tooltip>
                              <Typography variant="caption">
                                {behavior.fiveDomains.mentalStateIndicators.join(', ')}
                              </Typography>
                            </Box>
                          )}
                        </Stack>
                      </Box>
                    )}

                    {/* Tags */}
                    {behavior.tags && behavior.tags.length > 0 && (
                      <Box>
                        <Stack direction="row" spacing={1} flexWrap="wrap">
                          {behavior.tags.map((tag, idx) => (
                            <Chip key={idx} label={tag} size="small" variant="outlined" />
                          ))}
                        </Stack>
                      </Box>
                    )}

                    {/* Metadata */}
                    {behavior.metadata && (
                      <Box>
                        {behavior.metadata.seasonality && (
                          <Typography variant="caption" display="block">
                            🌡️ Season: {behavior.metadata.seasonality}
                          </Typography>
                        )}
                        {behavior.metadata.socialInteraction && (
                          <Typography variant="caption" display="block">
                            👥 Social: {behavior.metadata.socialInteraction}
                          </Typography>
                        )}
                      </Box>
                    )}

                    {/* Source */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <PublicIcon fontSize="small" color="action" />
                        <Typography variant="caption" color="text.secondary">
                          {behavior.source?.siteName || 'Unknown source'}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <CalendarTodayIcon fontSize="small" color="action" />
                        <Typography variant="caption" color="text.secondary">
                          {new Date(behavior.scrapedAt).toLocaleDateString()}
                        </Typography>
                      </Box>
                    </Box>
                  </Stack>
                </Paper>
              </ListItem>
              {index < behaviors.length - 1 && <Divider variant="inset" component="li" />}
            </React.Fragment>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

export default BehaviorList;
