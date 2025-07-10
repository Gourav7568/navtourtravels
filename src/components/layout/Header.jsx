import React, { useState, useEffect } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
  Box,
  Container,
  Button,
  alpha,
  Slide
} from '@mui/material';
import { styled } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { motion } from 'framer-motion';

const navItems = [
  { text: 'Home', path: '/' },
  { text: 'Tours', path: '/tours' },
  { text: 'About', path: '/about' },
  { text: 'Contact', path: '/contact' },
];

const StyledAppBar = styled(AppBar)(({ theme, scrolled }) => ({
  backgroundColor: scrolled ? alpha(theme.palette.background.default, 0.8) : 'transparent',
  backdropFilter: scrolled ? 'blur(10px)' : 'none',
  boxShadow: scrolled ? theme.shadows[4] : 'none',
  transition: 'all 0.3s ease-in-out',
  borderBottom: scrolled ? `1px solid ${theme.palette.divider}` : 'none',
}));

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  padding: theme.spacing(1, 0),
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(0.5, 0),
  },
}));

const NavButton = styled(Button)(({ theme }) => ({
  margin: theme.spacing(0, 1),
  padding: theme.spacing(1, 2),
  position: 'relative',
  color: theme.palette.text.primary,
  '&::after': {
    content: '""',
    position: 'absolute',
    width: 0,
    height: '2px',
    bottom: 8,
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: theme.palette.primary.main,
    transition: 'width 0.3s ease',
  },
  '&:hover::after, &.active::after': {
    width: '60%',
  },
  '&.active': {
    color: theme.palette.primary.main,
    backgroundColor: 'transparent',
  },
}));

const BookNowButton = styled(Button)(({ theme }) => ({
  marginLeft: theme.spacing(2),
  padding: theme.spacing(1, 3),
  borderRadius: '50px',
  fontWeight: 600,
  textTransform: 'none',
  boxShadow: '0 4px 14px 0 rgba(25, 118, 210, 0.39)',
  color: 'white',
  background: `linear-gradient(45deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 20px 0 rgba(25, 118, 210, 0.5)',
    background: `linear-gradient(45deg, ${theme.palette.primary.dark} 0%, ${theme.palette.secondary.dark} 100%)`,
  },
  transition: 'all 0.3s ease',
}));

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const theme = useTheme();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box
      sx={{
        width: 280,
        height: '100%',
        background: theme.palette.background.paper,
        display: 'flex',
        flexDirection: 'column',
      }}
      role="presentation"
    >
      <Box sx={{ p: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ fontWeight: 700, color: theme.palette.primary.main }}>
            Nav Tours And Travels
          </Typography>
          <IconButton onClick={handleDrawerToggle}>
            <CloseIcon />
          </IconButton>
        </Box>
      </Box>
      <List sx={{ p: 2, flexGrow: 1 }}>
        {navItems.map((item) => (
          <ListItem
            key={item.text}
            disablePadding
            sx={{
              mb: 1,
              borderRadius: 1,
              overflow: 'hidden',
              '&.active .MuiButtonBase-root': {
                color: 'white',
                backgroundColor: theme.palette.primary.main,
                '&:hover': {
                  backgroundColor: theme.palette.primary.dark,
                },
              },
            }}
            className={location.pathname === item.path ? 'active' : ''}
          >
            <ListItemButton
              component={RouterLink}
              to={item.path}
              sx={{
                width: '100%',
                borderRadius: 1,
                transition: 'all 0.3s',
              }}
            >
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontWeight: 500,
                  textAlign: 'left',
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Box sx={{ p: 2, borderTop: `1px solid ${theme.palette.divider}` }}>
        <BookNowButton
          fullWidth
          variant="contained"
          color="primary"
          component={RouterLink}
          to="/tours"
          size="large"
        >
          Book Now
        </BookNowButton>
      </Box>
    </Box>
  );

  return (
    <Slide appear={false} direction="down" in={!scrolled}>
      <StyledAppBar position="fixed" color="default" elevation={0} scrolled={scrolled ? 1 : 0}>
        <Container maxWidth="xl">
          <StyledToolbar disableGutters>
            <Box
              component={RouterLink}
              to="/"
              sx={{
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
                flexGrow: 1,
              }}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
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
                    letterSpacing: '0.5px',
                  }}
                >
                  NAV TOURS AND TRAVELS
                </Typography>
              </motion.div>
            </Box>

            {isMobile ? (
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="end"
                onClick={handleDrawerToggle}
                sx={{
                  color: 'text.primary',
                }}
              >
                {mobileOpen ? <CloseIcon /> : <MenuIcon />}
              </IconButton>
            ) : (
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {navItems.map((item) => (
                  <NavButton
                    key={item.text}
                    component={RouterLink}
                    to={item.path}
                    className={location.pathname === item.path ? 'active' : ''}
                  >
                    {item.text}
                  </NavButton>
                ))}
                <BookNowButton
                  variant="contained"
                  color="primary"
                  component={RouterLink}
                  to="/contact"
                  sx={{ ml: 2 }}
                >
                  Book Now
                </BookNowButton>
              </Box>
            )}
          </StyledToolbar>
        </Container>
        <Drawer
          anchor="right"
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': {
              width: 280,
              boxSizing: 'border-box',
              borderLeft: `1px solid ${theme.palette.divider}`,
              boxShadow: theme.shadows[16],
            },
          }}
        >
          {drawer}
        </Drawer>
      </StyledAppBar>
    </Slide>
  );
};

export default Header;
