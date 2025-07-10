import React from 'react';
import {
  Box,
  Container,
  Link,
  Typography,
  IconButton,
  useTheme,
  alpha,
  styled
} from '@mui/material';
import {
  Instagram,
  LinkedIn,
  Email,
  Phone,
  LocationOn,
  AccessTime
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const FooterContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  borderTop: `1px solid ${theme.palette.divider}`,
  padding: theme.spacing(6, 0, 3),
  position: 'relative',
  overflow: 'hidden',
  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(8, 0, 4),
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
  },
}));

const FooterTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  marginBottom: theme.spacing(2.5),
  position: 'relative',
  display: 'inline-block',
  fontSize: '1.1rem',
  color: theme.palette.text.primary,
  '&::after': {
    content: '""',
    position: 'absolute',
    left: 0,
    bottom: -8,
    width: '50px',
    height: '3px',
    background: theme.palette.primary.main,
    borderRadius: '3px',
  },
}));

const FooterLink = styled(Link)(({ theme }) => ({
  display: 'block',
  color: theme.palette.text.secondary,
  marginBottom: theme.spacing(1),
  transition: 'all 0.3s ease',
  '&:hover': {
    color: theme.palette.primary.main,
    transform: 'translateX(5px)',
    textDecoration: 'none',
  },
}));

const SocialIcon = styled(IconButton)(({ theme }) => ({
  backgroundColor: alpha(theme.palette.primary.main, 0.1),
  color: theme.palette.primary.main,
  marginRight: theme.spacing(1),
  marginBottom: theme.spacing(1),
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    transform: 'translateY(-3px)',
  },
}));

const ContactInfo = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'flex-start',
  marginBottom: theme.spacing(2),
  '& svg': {
    color: theme.palette.primary.main,
    marginRight: theme.spacing(1.5),
    marginTop: theme.spacing(0.5),
    flexShrink: 0,
  },
}));

const MotionBox = motion(Box);

const Footer = () => {
  const theme = useTheme();
  const currentYear = new Date().getFullYear();

  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <FooterContainer component="footer">
      <Container maxWidth="xl">
        {/* Flex Row Layout */}
        <Box
          display="flex"
          flexDirection={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems="flex-start"
          gap={4}
          flexWrap="wrap"
        >
          {/* Nav Tours And Travels */}
          <MotionBox
            flex={1}
            minWidth={260}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={footerVariants}
          >
            <Box display="flex" alignItems="center" mb={2}>
              <Typography
                variant="h5"
                component="span"
                sx={{
                  fontWeight: 800,
                  background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textFillColor: 'transparent',
                }}
              >
                Nav Tours And Travels
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" mb={3}>
              Your trusted travel partner for unforgettable journeys around the world.
              We specialize in creating personalized travel experiences that last a lifetime.
            </Typography>
            <Box>
              <SocialIcon aria-label="Instagram" component="a" href="https://www.instagram.com/navtours1?utm_source=qr&igsh=MWdxZTFmbGxoN2g0MA==" target="_blank" rel="noopener noreferrer">
                <Instagram />
              </SocialIcon>
              <SocialIcon aria-label="LinkedIn" component="a" href="https://www.linkedin.com/in/naveen-kumar-4a2" target="_blank" rel="noopener noreferrer">
                <LinkedIn />
              </SocialIcon>
            </Box>
          </MotionBox>

          {/* Quick Links */}
          <MotionBox
            flex={1}
            minWidth={200}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={footerVariants}
            transition={{ delay: 0.1 }}
          >
            <FooterTitle variant="h6">Quick Links</FooterTitle>
            <FooterLink component={RouterLink} to="/">Home</FooterLink>
            <FooterLink component={RouterLink} to="/tours">Tours</FooterLink>
            <FooterLink component={RouterLink} to="/about">About Us</FooterLink>
            <FooterLink component={RouterLink} to="/contact">Contact</FooterLink>
            <FooterLink component={RouterLink} to="/blog">Blog</FooterLink>
          </MotionBox>

          {/* Contact Info */}
          <MotionBox
            flex={1}
            minWidth={260}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={footerVariants}
            transition={{ delay: 0.2 }}
          >
            <FooterTitle variant="h6">Contact Us</FooterTitle>
            <ContactInfo>
              <Email fontSize="small" />
              <Typography variant="body2" color="text.secondary">
                navtours1@gmail.com
              </Typography>
            </ContactInfo>
            <ContactInfo>
              <Phone fontSize="small" />
              <Typography variant="body2" color="text.secondary">
                7053422931, 892071577
              </Typography>
            </ContactInfo>
            <ContactInfo>
              <LocationOn fontSize="small" />
              <Typography variant="body2" color="text.secondary">
                C-20, CBL, DABUA COLONY, FARIDABAD, Haryana, 121001
              </Typography>
            </ContactInfo>
            <ContactInfo>
              <AccessTime fontSize="small" />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Mon - Sun: 9:00 AM - 7:00 PM
                </Typography>
              </Box>
            </ContactInfo>
          </MotionBox>
        </Box>

        {/* Bottom Footer */}
        <Box mt={{ xs: 4, md: 6 }} pt={3} borderTop={`1px solid ${theme.palette.divider}`}>
          <Box
            display="flex"
            flexDirection={{ xs: 'column', md: 'row' }}
            justifyContent="space-evenly"
            alignItems="center"
            flexWrap="wrap"
            textAlign={{ xs: 'center', md: 'left' }}
            gap={2}
          >
            <Typography variant="body2" color="text.secondary">
              © {currentYear} Nav Tours And Travels. All rights reserved.
            </Typography>
            <Box display="flex" gap={2}>
              <FooterLink component={RouterLink} to="/privacy">Privacy Policy</FooterLink>
              <FooterLink component={RouterLink} to="/terms">Terms of Service</FooterLink>
              <FooterLink component={RouterLink} to="/cookies">Cookie Policy</FooterLink>
            </Box>
          </Box>
        </Box>
      </Container>
    </FooterContainer>
  );
};

export default Footer;
