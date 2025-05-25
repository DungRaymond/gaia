
import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  IconButton,
  Typography,
  Card,
  CardMedia,
  CardContent,
  useTheme,
  Fade,
  Skeleton,
  Chip,
  Button
} from '@mui/material';
import {
  ChevronLeft,
  ChevronRight,
  FiberManualRecord,
  FiberManualRecordOutlined,
  SwapHoriz,
  ShoppingCart,
  Favorite,
  FavoriteBorder
} from '@mui/icons-material';

// Import product data
import productsData from './../../products/dermagenetics.json';

const ProductCarousel = ({ 
  products = productsData, 
  autoPlay = true, 
  autoPlayInterval = 4000 
}) => {
  const theme = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(autoPlay);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [imageLoaded, setImageLoaded] = useState({});
  const [currentImageView, setCurrentImageView] = useState({}); // Track which image is showing for each product
  const [favorites, setFavorites] = useState(new Set());
  const autoPlayRef = useRef();

  // Initialize image view state
  useEffect(() => {
    const initialImageView = {};
    products.forEach(product => {
      initialImageView[product.id] = 'image1';
    });
    setCurrentImageView(initialImageView);
  }, [products]);

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === products.length - 1 ? 0 : prevIndex + 1
        );
      }, autoPlayInterval);
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying, products.length, autoPlayInterval]);

  // Navigation functions
  const goToNext = () => {
    setCurrentIndex(currentIndex === products.length - 1 ? 0 : currentIndex + 1);
  };

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? products.length - 1 : currentIndex - 1);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Image switching for current product
  const toggleProductImage = (productId) => {
    setCurrentImageView(prev => ({
      ...prev,
      [productId]: prev[productId] === 'image1' ? 'image2' : 'image1'
    }));
  };

  // Favorite toggle
  const toggleFavorite = (productId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  // Touch handlers for swipe functionality
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
    setIsAutoPlaying(false);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      goToNext();
    } else if (isRightSwipe) {
      goToPrevious();
    }

    // Resume auto-play after interaction
    setTimeout(() => setIsAutoPlaying(autoPlay), 3000);
  };

  const handleImageLoad = (productId, imageType) => {
    const key = `${productId}-${imageType}`;
    setImageLoaded(prev => ({ ...prev, [key]: true }));
  };

  const pauseAutoPlay = () => {
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(autoPlay), 4000);
  };

  const getCurrentImage = (product) => {
    return currentImageView[product.id] === 'image1' ? product.image1 : product.image2;
  };

  const handleAddToCart = (product, e) => {
    e.stopPropagation();
    console.log('Added to cart:', product);
    // Add your cart logic here
  };

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: '430px', // iPhone 14 Pro Max width
        mx: 'auto',
        position: 'relative',
        borderRadius: 3,
        overflow: 'hidden',
        // boxShadow: theme.shadows[10],
        background: 'linear-gradient(145deg, #f8f9fa, #ffffff)',
      }}
    >
      {/* Main Carousel Container */}
      <Box
        sx={{
          position: 'relative',
          height: '400px',
          overflow: 'hidden',
          borderRadius: '12px 12px 0 0',
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={pauseAutoPlay}
      >
        {/* Carousel Items */}
        <Box
          sx={{
            display: 'flex',
            transform: `translateX(-${currentIndex * 100}%)`,
            transition: 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            height: '100%',
          }}
        >
          {products.map((product, index) => (
            <Box
              key={product.id}
              sx={{
                minWidth: '100%',
                height: '100%',
                position: 'relative',
              }}
            >
              <Card
                sx={{
                  height: '100%',
                  borderRadius: 0,
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer',
                }}
              >
                {/* Product Image */}
                {!imageLoaded[`${product.id}-${currentImageView[product.id]}`] && (
                  <Skeleton
                    variant="rectangular"
                    width="100%"
                    height="450px"
                    animation="wave"
                  />
                )}
                <CardMedia
                  component="img"
                  height="250"
                  image={getCurrentImage(product)}
                  alt={product.title}
                  onLoad={() => handleImageLoad(product.id, currentImageView[product.id])}
                  sx={{
                    objectFit: 'cover',
                    display: imageLoaded[`${product.id}-${currentImageView[product.id]}`] ? 'block' : 'none',
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.05)',
                    },
                  }}
                />

                {/* Image Toggle Button */}
                <IconButton
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleProductImage(product.id);
                    pauseAutoPlay();
                  }}
                  sx={{
                    position: 'absolute',
                    top: 12,
                    left: 12,
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    backdropFilter: 'blur(10px)',
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,1)',
                      transform: 'scale(1.1)',
                    },
                    transition: 'all 0.2s ease',
                    zIndex: 2,
                  }}
                  size="small"
                >
                  <SwapHoriz fontSize="small" />
                </IconButton>

                {/* Favorite Button */}
                <IconButton
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(product.id);
                    pauseAutoPlay();
                  }}
                  sx={{
                    position: 'absolute',
                    top: 12,
                    right: 12,
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    backdropFilter: 'blur(10px)',
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,1)',
                      transform: 'scale(1.1)',
                    },
                    transition: 'all 0.2s ease',
                    zIndex: 2,
                  }}
                  size="small"
                >
                  {favorites.has(product.id) ? (
                    <Favorite fontSize="small" sx={{ color: '#f44336' }} />
                  ) : (
                    <FavoriteBorder fontSize="small" />
                  )}
                </IconButton>

                {/* Category Chip */}
                <Chip
                  label={product.category}
                  size="small"
                  sx={{
                    position: 'absolute',
                    bottom: 160,
                    left: 12,
                    backgroundColor: theme.palette.primary.main,
                    color: 'white',
                    fontWeight: 600,
                    fontSize: '0.7rem',
                  }}
                />

                {/* Product Info */}
                <CardContent
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'rgba(255,255,255,0.95)',
                    backdropFilter: 'blur(15px)',
                    borderTop: '1px solid rgba(255,255,255,0.2)',
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Typography
                      variant="h6"
                      id="title"
                      sx={{
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        color: theme.palette.text.primary,
                        flex: 1,
                      }}
                    >
                      {product.title}
                    </Typography>
                    <Typography
                      id="price"
                      variant="h6"
                      sx={{
                        fontWeight: 800,
                        fontSize: '1.2rem',
                        color: theme.palette.primary.main,
                        ml: 1,
                      }}
                    >
                      {product.price}
                    </Typography>
                  </Box>
                  
                  <Typography
                    variant="body2"
                    id="description"
                    sx={{
                      color: theme.palette.text.secondary,
                      fontSize: '0.85rem',
                      lineHeight: 1.4,
                      mb: 2,
                    }}
                  >
                    {product.description}
                  </Typography>

                  {/* Add to Cart Button */}
                  {/* <Button
                    variant="outlined"
                    size="medium"
                    halfWidth
                    startIcon={<ShoppingCart />}
                    onClick={(e) => handleAddToCart(product, e)}
                    sx={{
                      borderRadius: 2,
                      py: 1,
                      fontWeight: 600,
                      textTransform: 'none',
                      boxShadow: theme.shadows[4],
                      '&:hover': {
                        boxShadow: theme.shadows[8],
                        transform: 'translateY(-1px)',
                      },
                      transition: 'all 0.2s ease',
                    }}
                  >
                    Add to Cart
                  </Button> */}
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>

        {/* Navigation Arrows */}
        <IconButton
          onClick={(e) => {
            e.stopPropagation();
            goToPrevious();
            pauseAutoPlay();
          }}
          sx={{
            position: 'absolute',
            left: 8,
            top: '40%',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(255,255,255,0.9)',
            backdropFilter: 'blur(10px)',
            '&:hover': {
              backgroundColor: 'rgba(255,255,255,1)',
              transform: 'translateY(-50%) scale(1.1)',
            },
            transition: 'all 0.2s ease',
            zIndex: 3,
          }}
          size="small"
        >
          <ChevronLeft />
        </IconButton>

        <IconButton
          onClick={(e) => {
            e.stopPropagation();
            goToNext();
            pauseAutoPlay();
          }}
          sx={{
            position: 'absolute',
            right: 8,
            top: '40%',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(255,255,255,0.9)',
            backdropFilter: 'blur(10px)',
            '&:hover': {
              backgroundColor: 'rgba(255,255,255,1)',
              transform: 'translateY(-50%) scale(1.1)',
            },
            transition: 'all 0.2s ease',
            zIndex: 3,
          }}
          size="small"
        >
          <ChevronRight />
        </IconButton>

        {/* Progress Bar */}
        <Box
          sx={{
            position: 'absolute',
            top: 12,
            left: 60,
            right: 60,
            height: 3,
            backgroundColor: 'rgba(255,255,255,0.4)',
            borderRadius: 1.5,
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              height: '100%',
              width: `${((currentIndex + 1) / products.length) * 100}%`,
              backgroundColor: theme.palette.primary.main,
              borderRadius: 1.5,
              transition: 'width 0.7s ease',
            }}
          />
        </Box>
      </Box>

      {/* Dots Indicator */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          py: 2,
          gap: 0.5,
          backgroundColor: 'rgba(250,250,250,0.95)',
          backdropFilter: 'blur(10px)',
        }}
      >
        {products.map((_, index) => (
          <IconButton
            key={index}
            onClick={() => {
              goToSlide(index);
              pauseAutoPlay();
            }}
            sx={{
              p: 0.5,
              transition: 'all 0.2s ease',
              '&:hover': {
                transform: 'scale(1.2)',
              },
            }}
            size="small"
          >
            {index === currentIndex ? (
              <FiberManualRecord
                sx={{
                  color: theme.palette.primary.main,
                  fontSize: '12px',
                }}
              />
            ) : (
              <FiberManualRecordOutlined
                sx={{
                  color: theme.palette.grey[400],
                  fontSize: '12px',
                }}
              />
            )}
          </IconButton>
        ))}
      </Box>

      {/* Current Slide Counter */}
      {/* <Box
        sx={{
          position: 'absolute',
          bottom: 70,
          left: 12,
          backgroundColor: 'rgba(0,0,0,0.7)',
          color: 'white',
          px: 1.5,
          py: 0.5,
          borderRadius: 2,
          fontSize: '0.75rem',
          fontWeight: 600,
          backdropFilter: 'blur(10px)',
        }}
      >
        {currentIndex + 1} / {products.length}
      </Box> */}

      {/* Auto-play Indicator */}
      {/* <Fade in={isAutoPlaying}>
        <Box
          sx={{
            position: 'absolute',
            bottom: 70,
            right: 12,
            backgroundColor: 'rgba(76, 175, 80, 0.9)',
            color: 'white',
            p: 0.5,
            borderRadius: '50%',
            minWidth: 24,
            minHeight: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.7rem',
            animation: 'pulse 2s infinite',
            '@keyframes pulse': {
              '0%': { opacity: 0.7 },
              '50%': { opacity: 1 },
              '100%': { opacity: 0.7 },
            },
          }}
        >
          
        </Box>
      </Fade> */}
    </Box>
  );
};

export default ProductCarousel;