// Trang sản phẩm với danh sách xen kẽ (Next.js + React + MUI)
import React from 'react';
import { 
  Container, 
  Grid, 
  Box, 
  Typography, 
  Card, 
  CardMedia,
  CardContent,
  useMediaQuery
} from '@mui/material';
import { useTheme } from '@mui/material/styles';

// Dữ liệu mẫu sản phẩm
const products = [
  {
    id: 1,
    name: "Điện thoại thông minh X1",
    description: "Điện thoại cao cấp với camera 108MP, màn hình AMOLED 6.7 inch và hiệu năng mạnh mẽ với chip mới nhất.",
    image: "/api/placeholder/500/300"
  },
  {
    id: 2,
    name: "Laptop Ultrabook Y2",
    description: "Laptop mỏng nhẹ với thời lượng pin 15 giờ, màn hình 14 inch độ phân giải cao và bộ xử lý thế hệ mới.",
    image: "/api/placeholder/500/300"
  },
  {
    id: 3,
    name: "Tai nghe không dây Z3",
    description: "Tai nghe với công nghệ chống ồn chủ động, chất lượng âm thanh Hi-Fi và thời lượng pin 30 giờ.",
    image: "/api/placeholder/500/300"
  },
  {
    id: 4,
    name: "Đồng hồ thông minh W4",
    description: "Đồng hồ thông minh với tính năng theo dõi sức khỏe, chống nước và thời lượng pin 7 ngày.",
    image: "/api/placeholder/500/300"
  },
  {
    id: 5,
    name: "Máy ảnh mirrorless C5",
    description: "Máy ảnh mirrorless full-frame với độ phân giải 45MP, quay video 8K và chống rung 5 trục.",
    image: "/api/placeholder/500/300"
  },
];

export default function ProductList() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom align="center" sx={{ mb: 6 }}>
        Sản phẩm nổi bật
      </Typography>

      {products.map((product, index) => (
        <Box 
          key={product.id} 
          sx={{ 
            mb: 6,
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
          }}
        >
          <Grid container spacing={4}>
            {/* Sản phẩm ở vị trí chẵn: Chú thích - Ảnh */}
            {index % 2 !== 0 ? (
              <>
                <Grid item xs={12} md={6} 
                  sx={{ 
                    order: { xs: 2, md: 1 },
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  <CardContent>
                    <Typography variant="h5" component="h2" gutterBottom>
                      {product.name}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {product.description}
                    </Typography>
                  </CardContent>
                </Grid>
                <Grid item xs={12} md={6} sx={{ order: { xs: 1, md: 2 } }}>
                  <Card elevation={0}>
                    <CardMedia
                      component="img"
                      height="300"
                      image={product.image}
                      alt={product.name}
                      sx={{ 
                        borderRadius: 2,
                        objectFit: 'cover'
                      }}
                    />
                  </Card>
                </Grid>
              </>
            ) : (
              <>
                {/* Sản phẩm ở vị trí lẻ: Ảnh - Chú thích */}
                <Grid item xs={12} md={6} sx={{ order: { xs: 1, md: 1 } }}>
                  <Card elevation={0}>
                    <CardMedia
                      component="img"
                      height="300"
                      image={product.image}
                      alt={product.name}
                      sx={{ 
                        borderRadius: 2,
                        objectFit: 'cover'
                      }}
                    />
                  </Card>
                </Grid>
                <Grid item xs={12} md={6} 
                  sx={{ 
                    order: { xs: 2, md: 2 },
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  <CardContent>
                    <Typography variant="h5" component="h2" gutterBottom>
                      {product.name}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {product.description}
                    </Typography>
                  </CardContent>
                </Grid>
              </>
            )}
          </Grid>
        </Box>
      ))}
    </Container>
  );
}
