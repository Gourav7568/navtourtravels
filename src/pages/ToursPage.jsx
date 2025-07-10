import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia, 
  Rating, 
  Button, 
  TextField, 
  InputAdornment, 
  MenuItem, 
  Select, 
  FormControl, 
  InputLabel, 
  Slider, 
  Chip, 
  Stack,
  Pagination,
  CircularProgress
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Search, Place, FilterList, Clear } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

// Styled Components
const SearchSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(6, 0),
  backgroundColor: theme.palette.background.paper,
  marginBottom: theme.spacing(4),
  boxShadow: theme.shadows[1],
}));

const FilterChip = styled(Chip)(({ theme }) => ({
  marginRight: theme.spacing(1),
  marginBottom: theme.spacing(1),
}));

// Sample tour data (in a real app, this would come from an API)
const allTours = [
  {
    id: 1,
    title: 'Amber Palace',
    location: 'Rajasthan',
    duration: '7 Days',
    price: 1299,
    rating: 4.8,
    category: 'India',
    image: 'https://lh3.googleusercontent.com/gpms-cs-s/AB8u6HbK4ohG5VCgDr-zvUaFy9I8l_I_dGxYC_LOj_cIeFJ2Xwdwaz_EWR1E5b3zwZ3uE43uyxBVAI6P5QwJi17LMppU1rJGj8SuNhCP9144UK6b8QuTej0DvMzzijszda8NQXdxdZUvVw=s294-w294-h220-n-k-no',
    featured: true,
  },
  {
    id: 2,
    title: 'Taj Mahal',
    location: 'Uttar Pradesh',
    duration: '10 Days',
    price: 2499,
    rating: 4.9,
    category: 'India',
    image: 'https://lh3.googleusercontent.com/gpms-cs-s/AB8u6HZgLS3B_04aY6GTqcWT4tAqfPRfFKi8CkUn7vvuOhcsGaAgrkK-ntmudYHYyEJc5R2mDDS_sbZpa8PF-8ACqFHFfglku4GARlTVBfxwbje5IoML9P7Rx3HmqOpDtDm3X9qHHa5k=s294-w294-h220-n-k-no',
    featured: true,
  },
  {
    id: 3,
    title: 'Sri Harmandir Sahib',
    location: 'Punjab',
    duration: '5 Days',
    price: 1799,
    rating: 4.7,
    category: 'India',
    image: 'https://lh3.googleusercontent.com/gpms-cs-s/AB8u6HZoPJyOdSCpB4xbTjSNWk2GzOAQOSzWMSZTwAmPTNmDKr-UECXO-nSHZb0uKYZlU42QV9gTSm8H2-mfj6-G9P21THagV6OILSXV-6ZDi_TYhGo46HsMyzh7wQTZ4PUQ5_sf6B3O=s294-w294-h220-n-k-no',
    featured: true,
  },
  {
    id: 4,
    title: 'Mussoorie',
    location: 'Himachal Pradesh',
    duration: '8 Days',
    price: 1899,
    rating: 4.6,
    category: 'India',
    image: 'https://lh3.googleusercontent.com/gpms-cs-s/AB8u6HY8jK0bOK5rXD27uDfsKT2qX0h1IB7LknZY9NJJ0pOSN9swy0n64igzenssG7ECKf8KN4fRhAcRPf3KBu1tPBwv6ItsD7HTHof0c_E7DhqZD9Dh6sVZkZzCMK8CigO7C77v8M0=s294-w294-h220-n-k-no',
  },
  {
    id: 5,
    title: 'Red Fort',
    location: 'Delhi',
    duration: '6 Days',
    price: 2999,
    rating: 4.9,
    category: 'India',
    image: 'https://lh3.googleusercontent.com/gpms-cs-s/AB8u6HYZQFrV1BhVv6vsr7NV-6EqL1mDnDYyfjNfufgRDjxlejUhkvxPh-XzByuMqe5b2g-MET7lcZSMRP9VPh83np39G6TtoBNwZM-SF1kj4zVmJPkSZ35eDgDvOFlKSznU0ArTvQux0A=s294-w294-h220-n-k-no',
  },
  {
    id: 6,
    title: 'Summer Hill',
    location: 'Jammu & Kashmir',
    duration: '4 Days',
    price: 999,
    rating: 4.5,
    category: 'India',
    image: 'https://lh3.googleusercontent.com/gpms-cs-s/AB8u6HagDBMoBi7KzevE-awS1WyhKolt1AuAxQmUaIVLTnpI6EHU0vQ-QQzK8hZfllIZz7EGN3UtT6DUfn33Tnc4OLU7lSfHUZbJcHaJQTJ1Mwuxg002XVzl1YsOHodmsCLhS5O0XH7cyg=s294-w294-h220-n-k-no',
  },
];

// Get unique categories
const categories = ['All', ...new Set(allTours.map(tour => tour.category))];

const ToursPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  // Items per page
  const itemsPerPage = 6;

  // Filter and sort tours
  const filteredTours = allTours.filter(tour => {
    const matchesSearch = tour.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        tour.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || tour.category === selectedCategory;
    const matchesPrice = tour.price >= priceRange[0] && tour.price <= priceRange[1];
    return matchesSearch && matchesCategory && matchesPrice;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    // Default: featured first
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  // Get current tours for pagination
  const indexOfLastTour = page * itemsPerPage;
  const indexOfFirstTour = indexOfLastTour - itemsPerPage;
  const currentTours = filteredTours.slice(indexOfFirstTour, indexOfLastTour);
  const totalPages = Math.ceil(filteredTours.length / itemsPerPage);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    // Update URL with search params
    const params = new URLSearchParams();
    if (searchTerm) params.set('search', searchTerm);
    if (selectedCategory !== 'All') params.set('category', selectedCategory);
    setSearchParams(params);
  };

  // Handle category filter
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setPage(1);
    // Update URL with category
    const params = new URLSearchParams();
    if (searchTerm) params.set('search', searchTerm);
    if (category !== 'All') params.set('category', category);
    setSearchParams(params);
  };

  // Handle price range change
  const handlePriceChange = (event, newValue) => {
    setPriceRange(newValue);
    setPage(1);
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setPriceRange([0, 5000]);
    setSortBy('featured');
    setSearchParams({});
    setPage(1);
  };

  // Simulate loading
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm, selectedCategory, priceRange, sortBy, page]);

  return (
    <Box>
      {/* Search Section */}
      <SearchSection>
        <Container maxWidth="lg">
          <Typography variant="h3" component="h1" align="center" gutterBottom>
            Find Your Perfect Tour
          </Typography>
          <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 4, maxWidth: '700px', mx: 'auto' }}>
            Discover amazing destinations and book your next adventure
          </Typography>
          
          <Box component="form" onSubmit={handleSearch} sx={{ maxWidth: '800px', mx: 'auto' }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Search destinations, tours..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
                sx: { borderRadius: '50px', bgcolor: 'background.paper' },
              }}
            />
          </Box>
          
          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Button 
              variant="outlined" 
              onClick={() => setShowFilters(!showFilters)}
              startIcon={<FilterList />}
            >
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </Button>
          </Box>
          
          {/* Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Box sx={{ mt: 4, p: 3, bgcolor: 'background.default', borderRadius: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6">Filters</Typography>
                    <Button 
                      size="small" 
                      onClick={clearFilters}
                      startIcon={<Clear />}
                    >
                      Clear All
                    </Button>
                  </Box>
                  
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={4}>
                      <FormControl fullWidth>
                        <InputLabel id="category-label">Category</InputLabel>
                        <Select
                          labelId="category-label"
                          value={selectedCategory}
                          label="Category"
                          onChange={(e) => handleCategoryChange(e.target.value)}
                        >
                          {categories.map((category) => (
                            <MenuItem key={category} value={category}>
                              {category}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <FormControl fullWidth>
                        <InputLabel id="sort-label">Sort By</InputLabel>
                        <Select
                          labelId="sort-label"
                          value={sortBy}
                          label="Sort By"
                          onChange={(e) => setSortBy(e.target.value)}
                        >
                          <MenuItem value="featured">Featured</MenuItem>
                          <MenuItem value="price-asc">Price: Low to High</MenuItem>
                          <MenuItem value="price-desc">Price: High to Low</MenuItem>
                          <MenuItem value="rating">Top Rated</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Box>
                        <Typography gutterBottom>Price Range: ${priceRange[0]} - ${priceRange[1]}</Typography>
                        <Slider
                          value={priceRange}
                          onChange={handlePriceChange}
                          valueLabelDisplay="auto"
                          min={0}
                          max={5000}
                          step={100}
                        />
                      </Box>
                    </Grid>
                  </Grid>
                  
                  {/* Active filters */}
                  <Box sx={{ mt: 2 }}>
                    <Stack direction="row" flexWrap="wrap">
                      {selectedCategory !== 'All' && (
                        <FilterChip
                          label={`Category: ${selectedCategory}`}
                          onDelete={() => handleCategoryChange('All')}
                        />
                      )}
                      {(priceRange[0] > 0 || priceRange[1] < 5000) && (
                        <FilterChip
                          label={`Price: $${priceRange[0]} - $${priceRange[1]}`}
                          onDelete={() => setPriceRange([0, 5000])}
                        />
                      )}
                      {searchTerm && (
                        <FilterChip
                          label={`Search: ${searchTerm}`}
                          onDelete={() => setSearchTerm('')}
                        />
                      )}
                    </Stack>
                  </Box>
                </Box>
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </SearchSection>

      {/* Tours Grid */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="h5" component="h2">
            {filteredTours.length} {filteredTours.length === 1 ? 'Tour' : 'Tours'} Found
          </Typography>
          <FormControl sx={{ minWidth: 200 }} size="small">
            <InputLabel id="sort-label">Sort By</InputLabel>
            <Select
              labelId="sort-label"
              value={sortBy}
              label="Sort By"
              onChange={(e) => setSortBy(e.target.value)}
            >
              <MenuItem value="featured">Featured</MenuItem>
              <MenuItem value="price-asc">Price: Low to High</MenuItem>
              <MenuItem value="price-desc">Price: High to Low</MenuItem>
              <MenuItem value="rating">Top Rated</MenuItem>
            </Select>
          </FormControl>
        </Box>
        
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 10 }}>
            <CircularProgress />
          </Box>
        ) : filteredTours.length === 0 ? (
          <Box sx={{ textAlign: 'center', my: 10 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No tours found matching your criteria
            </Typography>
            <Button 
              variant="outlined" 
              color="primary" 
              onClick={clearFilters}
              sx={{ mt: 2 }}
            >
              Clear Filters
            </Button>
          </Box>
        ) : (
          <>
            <Grid container spacing={4}>
              {currentTours.map((tour, index) => (
                <Grid item xs={12} sm={6} lg={4} key={tour.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                    whileHover={{ y: -5 }}
                  >
                    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                      <Box sx={{ position: 'relative' }}>
                        <CardMedia
                          component="img"
                          height="200"
                          image={tour.image}
                          alt={tour.title}
                        />
                        {tour.featured && (
                          <Chip 
                            label="Featured" 
                            color="primary" 
                            size="small" 
                            sx={{ 
                              position: 'absolute', 
                              top: 10, 
                              right: 10,
                              fontWeight: 'bold'
                            }} 
                          />
                        )}
                      </Box>
                      <CardContent sx={{ flexGrow: 1 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="h6" component="h3" sx={{ fontWeight: 600 }}>
                            {tour.title}
                          </Typography>
                          <Typography color="primary" fontWeight="bold">
                            ${tour.price}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                          <Place fontSize="small" color="action" sx={{ mr: 0.5 }} />
                          <Typography variant="body2" color="text.secondary">
                            {tour.location}
                          </Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                          {tour.duration}
                        </Typography>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Rating value={tour.rating} precision={0.1} readOnly size="small" />
                            <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                              {tour.rating}
                            </Typography>
                          </Box>
                          <Button 
                            variant="contained" 
                            color="primary" 
                            size="small"
                            sx={{ borderRadius: '20px', textTransform: 'none' }}
                          >
                            View Details
                          </Button>
                        </Box>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
            
            {/* Pagination */}
            {filteredTours.length > itemsPerPage && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={(e, value) => setPage(value)}
                  color="primary"
                  size="large"
                  showFirstButton
                  showLastButton
                />
              </Box>
            )}
          </>
        )}
      </Container>
    </Box>
  );
};

export default ToursPage;
