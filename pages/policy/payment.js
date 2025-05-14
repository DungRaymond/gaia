import React from 'react';
import { Container, Typography, Box, Divider, List, ListItem, ListItemText, Link, Grid } from '@mui/material';

export default function Page() {
  return (
    <Container maxWidth="md" sx={{ padding: '20px', backgroundColor: '#f9f9f9' }}>
      <Typography variant="h3" gutterBottom textAlign="center">
        CHÍNH SÁCH THANH TOÁN
      </Typography>
      <Divider sx={{ margin: '16px 0' }} />

      <Box>
        <Typography variant="body1" paragraph>
          Khi mua sản phẩm của Gaia Cosmeceuticals, Quý khách hàng có thể thanh toán bằng hai hình thức dưới đây:
        </Typography>

        <Typography variant="h5" gutterBottom>
          1. Giao hàng và thu tiền tận nơi (Ship COD)
        </Typography>
        <Typography variant="body1" paragraph>
          Quý khách thanh toán cho nhân viên giao hàng toàn bộ giá trị đơn hàng đã mua. 
          <strong>Lưu ý:</strong> Kiểm tra sản phẩm trước khi nhận hàng.
        </Typography>

        <Typography variant="h5" gutterBottom>
          2. Thanh toán bằng hình thức chuyển khoản
        </Typography>
        <Typography variant="body1" paragraph>
          Áp dụng cho khách hàng có nhu cầu sử dụng phương thức thanh toán trước khi nhận hàng hoặc địa điểm giao hàng khác với địa điểm thanh toán.
        </Typography>
        <Typography variant="body1" paragraph>
          Chúng tôi sẽ thu tiền trước 100% giá trị đơn hàng + phí vận chuyển (Cước phí tính theo đơn vị vận chuyển).
        </Typography>

        <Typography variant="body1" paragraph>
          Quý khách vui lòng chuyển tiền vào tài khoản dưới đây:
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Typography variant="h6">Với khách hàng không yêu cầu xuất hoá đơn VAT:</Typography>
            <List>
              <ListItem>
                <ListItemText primary="CHỦ TÀI KHOẢN: TRẦN THỊ ĐỊNH" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Số TK: xxxxxxxxxxx tại Ngân hàng Vietcombank - Chi nhánh Tây Hà Nội" />
              </ListItem>
            </List>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="h6">Với khách hàng yêu cầu xuất hoá đơn VAT:</Typography>
            <List>
              <ListItem>
                <ListItemText primary="CHỦ TÀI KHOẢN: CÔNG TY TNHH GAIA VIỆT NAM" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Số TK 1: xxxx xxxx xxxx tại Ngân hàng TMCP Sài Gòn Thương Tín – Chi nhánh Đống Đa" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Số TK 2: xxxxxxxxxxxxx tại Ngân hàng TMCP Quân Đội – PGD Đan Phượng – Chi nhánh Mỹ Đình" />
              </ListItem>
            </List>
          </Grid>
        </Grid>

        <Typography variant="body1" paragraph>
          Lưu ý: Giá tiền trên phiếu xác nhận đơn hàng chưa bao gồm phí vận chuyển.
        </Typography>

        <Typography variant="h5" gutterBottom>
          Thông tin liên hệ hỗ trợ
        </Typography>

        <Typography variant="body1" paragraph>
          Nếu có bất kỳ thắc mắc nào về chính sách của Gaia Cosmeceuticals, Quý khách xin vui lòng liên hệ theo thông tin dưới đây:
        </Typography>

        <List>
          <ListItem>
            <ListItemText primary="Hotline: 0903 68 6655 / 0386 10 6666" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Email: info@gaiacosmetics.com" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Website: https://gaiacosmetics.vn/" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Facebook: https://www.facebook.com/gaiavietnam" />
          </ListItem>
        </List>
      </Box>
    </Container>
  );
}
