import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  TextField, 
  Button, 
  Paper, 
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Alert,
  CircularProgress
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { 
  Email as EmailIcon, 
  Phone as PhoneIcon, 
  LocationOn as LocationIcon, 
  Send as SendIcon
} from '@mui/icons-material';
import { motion } from 'framer-motion';

// Styled Components
const ContactSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(8, 0),
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(4, 0),
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(3, 0),
  },
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  position: 'relative',
  display: 'inline-block',
  marginBottom: theme.spacing(5),
  [theme.breakpoints.down('sm')]: {
    marginBottom: theme.spacing(3),
  },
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

const ContactCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  transition: 'transform 0.3s, box-shadow 0.3s',
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(3),
    marginBottom: theme.spacing(2),
  },
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: theme.shadows[8],
  },
}));

const ContactIcon = styled(Box)(({ theme }) => ({
  width: 60,
  height: 60,
  borderRadius: '50%',
  backgroundColor: theme.palette.primary.light,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: theme.spacing(2),
  color: theme.palette.primary.contrastText,
  '& svg': {
    fontSize: 30,
  },
}));

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tourType: '',
    travelDate: '',
    destination: '',
    message: '',
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ success: false, message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
      isValid = false;
    }

    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
      isValid = false;
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
      isValid = false;
    }

    if (!formData.tourType) {
      newErrors.tourType = 'Tour type is required';
      isValid = false;
    }

    if (!formData.travelDate) {
      newErrors.travelDate = 'Travel date is required';
      isValid = false;
    }

    if (!formData.destination) {
      newErrors.destination = 'Destination is required';
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide some details about your inquiry';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      // Simulate API call
      setTimeout(() => {
        console.log('Form submitted:', formData);
        setIsSubmitting(false);
        setSubmitStatus({
          success: true,
          message: 'Your message has been sent successfully! We will get back to you soon.'
        });
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          tourType: '',
          travelDate: '',
          destination: '',
          message: '',
        });
        
        // Clear success message after 5 seconds
        setTimeout(() => {
          setSubmitStatus({ success: false, message: '' });
        }, 5000);
      }, 1500);
    }
  };

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(https://www.theindiatourism.com/images/tourism-india.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: '#fff',
          py: { xs: 8, sm: 10, md: 15 },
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
            <Typography 
              variant="h2" 
              component="h1" 
              gutterBottom 
              sx={{ 
                fontWeight: 700, 
                fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.2rem' },
                px: { xs: 2, sm: 0 },
                lineHeight: 1.2
              }}
            >
              Contact Us
            </Typography>
            <Typography 
              variant="h5" 
              sx={{ 
                maxWidth: '800px', 
                mx: 'auto',
                fontSize: { xs: '1.1rem', sm: '1.25rem' },
                px: { xs: 2, sm: 3, md: 0 },
                lineHeight: 1.6
              }}
            >
              We'd love to hear from you. Get in touch with our team for any questions or inquiries.
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* Contact Info Section */}
      <ContactSection>
        <Container maxWidth="lg">
          {/* Contact Info Cards */}
          <Grid container spacing={4} sx={{ mb: 8 }}>
            <Grid item xs={12} md={4}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <ContactCard elevation={3}>
                  <ContactIcon>
                    <EmailIcon />
                  </ContactIcon>
                  <Typography variant="h6" component="h3" gutterBottom>
                    Email Us
                  </Typography>
                  <Typography variant="body1" color="text.secondary" gutterBottom>
                    navtours1@gmail.com
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    We'll respond within 24 hours
                  </Typography>
                </ContactCard>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={4}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <ContactCard elevation={3}>
                  <ContactIcon>
                    <PhoneIcon />
                  </ContactIcon>
                  <Typography variant="h6" component="h3" gutterBottom>
                    Call Us
                  </Typography>
                  <Typography variant="body1" color="text.secondary" gutterBottom>
                    7053422931, 892071577
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Mon-Sun, 9am-7pm (IST)
                  </Typography>
                </ContactCard>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={4}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <ContactCard elevation={3}>
                  <ContactIcon>
                    <LocationIcon />
                  </ContactIcon>
                  <Typography variant="h6" component="h3" gutterBottom>
                    Visit Us
                  </Typography>
                  <Typography variant="body1" color="text.secondary" gutterBottom>
                    C-20, CBL, DABUA COLONY
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    FARIDABAD, Haryana, 121001
                  </Typography>
                </ContactCard>
              </motion.div>
            </Grid>
          </Grid>

          {/* Enquiry Form Section */}
          <Box sx={{ maxWidth: 900, mx: 'auto', mb: 8 }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Paper 
                elevation={0}
                sx={{
                  gap: 2,
                  p: { xs: 3, md: 5 },
                  borderRadius: 0,
                  backgroundColor: '#fff',
                  boxShadow: 'none',
                  border: '1px solid #e0e0e0',
                  maxWidth: '600px',
                  mx: 'auto',
                  width: '90%',
                  '& .MuiFormHelperText-root': {
                    fontSize: '0.7rem',
                    mt: 0.5
                  },
                  '& .MuiInputLabel-root': {
                    fontSize: '0.9rem',
                  },
                  '& .MuiOutlinedInput-input': {
                    padding: '8.5px 14px',
                    fontSize: '0.9rem'
                  }
                }}
              >
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                  <SectionTitle variant="h4" component="h2" sx={{ mb: 4, fontSize: '1.75rem', fontWeight: 600, textAlign: 'left' }}>
                    Tour Enquiry Form
                  </SectionTitle>
                </Box>
                
                {submitStatus.message && (
                  <Alert 
                    severity={submitStatus.success ? 'success' : 'error'} 
                    sx={{ mb: 3, textAlign: 'left' }}
                  >
                    {submitStatus.message}
                  </Alert>
                )}
                
                <Box 
                  component="form"
                  onSubmit={handleSubmit}
                  noValidate
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.5,
                    '& .MuiFormControl-root': {
                      width: '100%',
                      my: 0.5
                    },
                    '& .MuiFormHelperText-root': {
                      fontSize: '0.7rem',
                      mt: 0.5,
                      mx: 0,
                      lineHeight: 1.2
                    },
                    '& .MuiInputLabel-root': {
                      fontSize: '0.85rem',
                      transform: 'translate(14px, 13px) scale(1)'
                    },
                    '& .MuiInputLabel-shrink': {
                      transform: 'translate(14px, -6px) scale(0.85)'
                    },
                    '& .MuiOutlinedInput-input': {
                      padding: '10px 14px',
                      fontSize: '0.9rem',
                      height: '1.2em'
                    },
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 0,
                      '& fieldset': {
                        borderWidth: '1px !important'
                      }
                    }
                  }}
                >
                  <TextField
                    fullWidth
                    label="Your Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    error={!!errors.name}
                    helperText={errors.name}
                    variant="outlined"
                    required
                    size="small"
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                  />
                  <TextField
                    fullWidth
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={!!errors.email}
                    helperText={errors.email}
                    variant="outlined"
                    required
                    size="small"
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                  />
                  <TextField
                    fullWidth
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    error={!!errors.phone}
                    helperText={errors.phone}
                    variant="outlined"
                    required
                    size="small"
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          +91
                        </InputAdornment>
                      ),
                    }}
                  />
                  <FormControl fullWidth error={!!errors.tourType} required size="small">
                    <InputLabel id="tour-type-label">Type of Tour</InputLabel>
                    <Select
                      labelId="tour-type-label"
                      name="tourType"
                      value={formData.tourType}
                      onChange={handleChange}
                      label="Type of Tour"
                      sx={{ '& .MuiSelect-select': { py: '10px' } }}
                    >
                      <MenuItem value="">Select tour type</MenuItem>
                      <MenuItem value="Family Vacation">Family Vacation</MenuItem>
                      <MenuItem value="Honeymoon">Honeymoon</MenuItem>
                      <MenuItem value="Adventure">Adventure</MenuItem>
                      <MenuItem value="Cultural">Cultural</MenuItem>
                      <MenuItem value="Beach Holiday">Beach Holiday</MenuItem>
                      <MenuItem value="Wildlife Safari">Wildlife Safari</MenuItem>
                      <MenuItem value="Pilgrimage">Pilgrimage</MenuItem>
                      <MenuItem value="Custom Package">Custom Package</MenuItem>
                    </Select>
                    {errors.tourType && (
                      <FormHelperText>{errors.tourType}</FormHelperText>
                    )}
                  </FormControl>
                  <TextField
                    fullWidth
                    label="Destination"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    error={!!errors.destination}
                    helperText={errors.destination}
                    variant="outlined"
                    required
                    size="small"
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                  />
                  <TextField
                    fullWidth
                    label="Travel Date"
                    name="travelDate"
                    type="date"
                    value={formData.travelDate}
                    onChange={handleChange}
                    error={!!errors.travelDate}
                    helperText={errors.travelDate}
                    variant="outlined"
                    required
                    size="small"
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                  <TextField
                    fullWidth
                    label="Your Requirements & Preferences"
                    name="message"
                    multiline
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    error={!!errors.message}
                    helperText={errors.message || "Please include any special requirements, preferred hotels, budget range, etc."}
                    variant="outlined"
                    required
                    size="small"
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    size="medium"
                    endIcon={<SendIcon />}
                    disabled={isSubmitting}
                    sx={{ 
                      mt: 0.5,
                      py: 0.75,
                      px: 3,
                      fontSize: '0.9rem',
                      fontWeight: 500,
                      textTransform: 'none',
                      borderRadius: 0,
                      backgroundColor: '#1a237e',
                      '&:hover': {
                        backgroundColor: '#283593',
                      },
                    }}
                    fullWidth
                  >
                    {isSubmitting ? (
                      <>
                        <CircularProgress size={24} color="inherit" sx={{ mr: 1 }} />
                        Sending Enquiry...
                      </>
                    ) : (
                      'Submit Enquiry'
                    )}
                  </Button>
                
                </Box>
              </Paper>
              <Box sx={{ textAlign: 'center', mt: 1.5, color: 'text.secondary', fontSize: '0.8rem' }}>
                We'll get back to you within 24 hours
              </Box>
            </motion.div>
          </Box>
          
          {/* Map Section */}
          <Box sx={{ mb: 8 }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Box
                sx={{
                  width: '100%',
                  height: '400px',
                  borderRadius: 2,
                  overflow: 'hidden',
                  boxShadow: 3,
                }}
              >
                <iframe
                  title="Our Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.223489981689!2d77.31701531508315!3d28.50251888246729!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce6e1b9c6a9c9%3A0x9cb3c5b5b5b5b5b5!2sFaridabad%2C%20Haryana%20121001!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </Box>
            </motion.div>
          </Box>
        </Container>
      </ContactSection>
    </Box>
  );
};

export default ContactPage;
