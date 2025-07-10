import React from 'react';
import { Box, Button, Container, Typography, Grid, Card, CardContent, CardMedia, Rating } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';

// Styled Components
const HeroSection = styled(Box)(({ theme }) => ({
  backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(https://hblimg.mmtcdn.com/content/hubble/img/delhi/mmt/activities/m_activities_delhi_red_fort_l_341_817.jpg)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  color: '#fff',
  padding: theme.spacing(15, 0),
  textAlign: 'center',
  marginTop: theme.mixins.toolbar.minHeight,
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(10, 0),
  },
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  position: 'relative',
  display: 'inline-block',
  marginBottom: theme.spacing(5),
  '&::after': {
    content: '""',
    position: 'absolute',
    width: '50px',
    height: '3px',
    bottom: '-10px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: theme.palette.primary.main,
  },
}));

// Sample data for featured tours
const featuredTours = [
  {
    id: 1,
    title: 'Mumbai',
    location: 'Maharashtra',
    duration: '7 Days',
    price: '$1,299',
    rating: 4.8,
    image: 'https://lh3.googleusercontent.com/gpms-cs-s/AB8u6HYrLKarC2h-niHenVVXWxCW6U090-hkY7aZGP7HxIMjJu9pnI4_g25bgdYjun2B_hELZ9t9G6qsKDiTtKyDwtLYaPht31DVJdv8I0miLd4qZlxFrCAOsAdwX6L4WeoOlERscCj4IA=s294-w294-h220-n-k-no',
  },
  {
    id: 2,
    title: 'Delhi',
    location: 'Delhi',
    duration: '10 Days',
    price: '$2,499',
    rating: 4.9,
    image: 'https://lh3.googleusercontent.com/gpms-cs-s/AB8u6HZY2L3v2lKqgcMpFodNSmy3fd8cDU7KnqoWnD9Q7gvdSEZ_4J9TPoAmJ6Qgp7qIwK3HFeS2dmB-HWxGMePeL6cLMG76u5p3SaF-PTA7hFPcHBBPNFH4YqMHgDysWC74mAmXxYI=s294-w294-h220-n-k-no',
  },
  {
    id: 3,
    title: 'Jaipur',
    location: 'Rajasthan',
    duration: '5 Days',
    price: '$1,799',
    rating: 4.7,
    image: 'https://lh3.googleusercontent.com/gps-cs-s/AC9h4nqSQmWwIhuUplTp4SInIDN6VaW1R1yr2j3miizQ1TYF2neIS9io5bDEq3bUhQVL6Kzf5ovl7PL9I0sXI9ZrMNGRH3-RcFhC6MTKKFp_hTvjXYK6qy3x4bDBzDBVFqxE05bBtrqxkA=s1360-w1360-h1020-rw',
  },
];

const HomePage = () => {
  return (
    <>
      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700, mb: 2 }}>
              Discover Your Next Adventure
            </Typography>
            <Typography variant="h5" paragraph sx={{ mb: 4, maxWidth: '700px', mx: 'auto' }}>
              Explore the world's most beautiful destinations with our expertly crafted tours and travel experiences.
            </Typography>
            <Button
              component={RouterLink}
              to="/tours"
              variant="contained"
              color="primary"
              size="large"
              sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}
            >
              Explore Tours
            </Button>
          </motion.div>
        </Container>
      </HeroSection>

      {/* Featured Tours Section */}
      <Box sx={{ py: 8 }}>
        <Container maxWidth="xl">
          <SectionTitle variant="h3" component="h2" align="center">
            Featured Tours
          </SectionTitle>
          <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 6, maxWidth: '700px', mx: 'auto' }}>
            Discover our most popular travel destinations and experiences
          </Typography>
          
          <Grid container spacing={4}>
            {featuredTours.map((tour, index) => (
              <Grid item xs={12} sm={6} md={4} key={tour.id}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -5 }}
                >
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <CardMedia
                      component="img"
                      height="200"
                      image={tour.image}
                      alt={tour.title}
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="h6" component="h3">
                          {tour.title}
                        </Typography>
                        <Typography color="primary" fontWeight="bold">
                          {tour.price}
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                        {tour.location} • {tour.duration}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', mt: 'auto' }}>
                        <Rating value={tour.rating} precision={0.1} readOnly size="small" />
                        <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                          {tour.rating}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
          
          <Box sx={{ textAlign: 'center', mt: 6 }}>
            <Button
              component={RouterLink}
              to="/tours"
              variant="outlined"
              color="primary"
              size="large"
            >
              View All Tours
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Why Choose Us Section */}
      <Box sx={{ py: 8, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <SectionTitle variant="h3" component="h2" align="center">
            Why Choose Us
          </SectionTitle>
          <Grid container spacing={4} sx={{ mt: 4 }}>
            {[
              {
                icon: '🌍',
                title: 'Best Destinations',
                description: 'Carefully selected destinations to ensure you have the best experience.',
              },
              {
                icon: '💰',
                title: 'Best Price Guarantee',
                description: 'We offer the best prices for your next dream trip.',
              },
              {
                icon: '🛡️',
                title: 'Secure & Easy Booking',
                description: 'Our booking process is quick and secure, with 24/7 support.',
              },
              {
                icon: '⭐',
                title: 'Customer Satisfaction',
                description: 'Thousands of satisfied customers who trust our services.',
              },
            ].map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Box sx={{ textAlign: 'center', p: 3, height: '100%' }}>
                    <Typography variant="h2" sx={{ mb: 2 }}>{feature.icon}</Typography>
                    <Typography variant="h6" component="h3" gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </>
  );
};

export default HomePage;
