import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Avatar, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';

// Styled Components
const Section = styled(Box)(({ theme }) => ({
  padding: theme.spacing(8, 0),
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(6, 0),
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

const TeamMemberCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  padding: theme.spacing(3, 2),
  transition: 'transform 0.3s, box-shadow 0.3s',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: theme.shadows[8],
  },
}));

const StatBox = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  padding: theme.spacing(3),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[2],
  height: '100%',
  transition: 'transform 0.3s, box-shadow 0.3s',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: theme.shadows[8],
  },
}));

const AboutPage = () => {
  const stats = [
    { number: '10K+', label: 'Happy Travelers' },
    { number: '500+', label: 'Destinations' },
    { number: '98%', label: 'Satisfaction Rate' },
    { number: '15', label: 'Years Experience' },
  ];

  const teamMembers = [
    {
      name: 'John Smith',
      role: 'CEO & Founder',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      bio: 'Travel enthusiast with over 20 years of experience in the industry.'
    },
    {
      name: 'Sarah Johnson',
      role: 'Travel Expert',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      bio: 'Passionate about creating unforgettable travel experiences for our clients.'
    },
    {
      name: 'Michael Chen',
      role: 'Tour Guide',
      image: 'https://randomuser.me/api/portraits/men/75.jpg',
      bio: 'Local expert with in-depth knowledge of hidden gems and cultural insights.'
    },
    {
      name: 'Emma Wilson',
      role: 'Customer Support',
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      bio: 'Dedicated to ensuring every traveler has a seamless experience.'
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(https://www.timesindiatravels.com/wp-content/uploads/2020/02/time27-2-20.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: '#fff',
          py: 15,
          display: 'flex',
          alignItems: 'center',
          textAlign: 'center',
          marginTop: '60px'
        }}
      >
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
              About Nav Tours And Travels
            </Typography>
            <Typography variant="h5" sx={{ maxWidth: '800px', mx: 'auto' }}>
              Crafting unforgettable travel experiences since 2008
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* Our Story Section */}
      <Section>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <SectionTitle variant="h3" component="h2">
                  Our Story
                </SectionTitle>
                <Typography variant="body1" color="text.secondary" paragraph>
                  Founded in 2008, Nav Tours And Travels began as a small team of passionate travelers with a simple mission: to help people explore the world with ease and confidence. What started as a modest travel agency has grown into a leading travel company, serving thousands of satisfied customers worldwide.
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                  Our journey has been filled with incredible experiences, from organizing dream vacations to creating meaningful connections between travelers and local cultures. We believe that travel has the power to transform lives, broaden perspectives, and create lasting memories.
                </Typography>
                <Button 
                  variant="contained" 
                  color="primary" 
                  size="large"
                  component={RouterLink}
                  to="/tours"
                  sx={{ mt: 2 }}
                >
                  Explore Our Tours
                </Button>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
             
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Section>

      {/* Stats Section */}
      <Box sx={{ py: 8, backgroundColor: 'background.default' }}>
        <Container maxWidth="lg">
          <Grid container spacing={3}>
            {stats.map((stat, index) => (
              <Grid item xs={6} sm={3} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <StatBox>
                    <Typography variant="h3" component="div" color="primary" fontWeight="bold" gutterBottom>
                      {stat.number}
                    </Typography>
                    <Typography variant="h6" component="div">
                      {stat.label}
                    </Typography>
                  </StatBox>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Our Mission Section */}
      <Section>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center" direction={{ xs: 'column-reverse', md: 'row' }}>
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
             
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <SectionTitle variant="h3" component="h2">
                  Our Mission
                </SectionTitle>
                <Typography variant="body1" color="text.secondary" paragraph>
                  At Nav Tours And Travels, our mission is to make travel accessible, enjoyable, and meaningful for everyone. We strive to provide exceptional service, carefully curated experiences, and expert guidance to ensure that every journey is memorable and hassle-free.
                  This servers better experiences to our clients and helps them explore the world with confidence and excitement.
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                  We are committed to sustainable and responsible tourism practices that benefit both travelers and local communities. By working with local partners and supporting eco-friendly initiatives, we aim to preserve the beauty and cultural heritage of the destinations we visit.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, mt: 3, flexWrap: 'wrap' }}>
                  <Button 
                    variant="contained" 
                    color="primary" 
                    component={RouterLink}
                    to="/contact"
                  >
                    Contact Us
                  </Button>
                  <Button 
                    variant="outlined" 
                    color="primary"
                    component={RouterLink}
                    to="/tours"
                  >
                    View Tours
                  </Button>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Section>

      {/* Team Section */}
      <Box sx={{ py: 8, backgroundColor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={6}>
            <SectionTitle variant="h3" component="h2">
              Meet Our Team
            </SectionTitle>
            <Typography variant="body1" color="text.secondary" maxWidth="700px" mx="auto">
              Our team of experienced travel professionals is dedicated to creating unforgettable experiences for our clients.
            </Typography>
          </Box>
          
          <Grid container spacing={4}>
            {teamMembers.map((member, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <TeamMemberCard>
                    <Avatar 
                      src={member.image} 
                      alt={member.name}
                      sx={{ 
                        width: 120, 
                        height: 120, 
                        mb: 2,
                        border: '3px solid',
                        borderColor: 'primary.main'
                      }} 
                    />
                    <Typography variant="h6" component="h3" gutterBottom>
                      {member.name}
                    </Typography>
                    <Typography variant="subtitle2" color="primary" gutterBottom>
                      {member.role}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {member.bio}
                    </Typography>
                  </TeamMemberCard>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Typography variant="h3" component="h2" gutterBottom>
              Ready for Your Next Adventure?
            </Typography>
            <Typography variant="h6" color="text.secondary" paragraph sx={{ mb: 4 }}>
              Let us help you plan the perfect trip tailored to your interests and preferences.
            </Typography>
            <Button 
              variant="contained" 
              color="primary" 
              size="large"
              component={RouterLink}
              to="/contact"
              sx={{ px: 6, py: 1.5, fontSize: '1.1rem' }}
            >
              Get in Touch
            </Button>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default AboutPage;
