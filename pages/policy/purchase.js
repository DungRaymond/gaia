import React from 'react';
import { Container, Typography, Box, Divider, List, ListItem, ListItemText, Grid } from '@mui/material';

export default function Page() {
  return (
    <Container maxWidth="md" sx={{ padding: '20px', backgroundColor: '#f9f9f9' }}>
      <Typography variant="h3" gutterBottom textAlign="center">
        CHÍNH SÁCH MUA HÀNG
      </Typography>
      <Divider sx={{ margin: '16px 0' }} />

      <Box>
        <Typography variant="h5" gutterBottom>
          BƯỚC 1: TRUY CẬP VÀO WEBSITE GAIACOSMETICS.VN
        </Typography>
        <Typography variant="body1" paragraph>
          Khách hàng truy cập vào website gaiacosmetics.vn để tham khảo các sản phẩm mong muốn.
        </Typography>

        <Typography variant="h5" gutterBottom>
          BƯỚC 2: LỰA CHỌN SẢN PHẨM MONG MUỐN
        </Typography>
        <Typography variant="body1" paragraph>
          Mỗi một sản phẩm cụ thể đều có tên sản phẩm, hình ảnh sản phẩm, mô tả chi tiết, thành phần và hướng dẫn sử dụng. Khách hàng sẽ kiểm tra kỹ các thông tin sản phẩm trước khi lựa chọn đặt hàng.
        </Typography>
        
        <Typography variant="h5" gutterBottom>
          BƯỚC 3: ĐẶT HÀNG
        </Typography>
        <Typography variant="body1" paragraph>
          Khách hàng sẽ chọn mục Thêm vào giỏ hoặc chọn mục Mua ngay nếu muốn đặt sản phẩm. Khi bấm vào mục Thêm vào giỏ, hoặc mục Mua ngay, trên website sẽ hiển thị thông báo nhanh về số lượng khách hàng đã chọn, đơn giá và tổng giá trị đơn hàng. Khách hàng có thể ghi các yêu cầu cụ thể liên quan đến việc đặt hàng tại mục ghi chú.
        </Typography>
        
        <Typography variant="h5" gutterBottom>
          BƯỚC 4: THANH TOÁN
        </Typography>
        <Typography variant="body1" paragraph>
          Khách hàng bấm vào biểu tượng giỏ hàng tại phía trên, bên góc phải màn hình để kiểm tra lại toàn bộ giỏ hàng của mình. Sau đó chọn vào mục Thanh toán. Tại đây khách hàng điền các thông tin theo hướng dẫn để phục vụ cho việc giao nhận hàng.
        </Typography>
        <Typography variant="body1" paragraph>
          Khách hàng có thể chọn 1 trong 2 phương thức là chuyển khoản qua ngân hàng và thanh toán khi nhận hàng (COD). Điền mã giảm giá (nếu có). Cuối cùng bấm Đặt hàng để hoàn tất việc đặt hàng.
        </Typography>

        <Typography variant="h5" gutterBottom>
          BƯỚC 5: KẾT THÚC ĐƠN ĐẶT HÀNG
        </Typography>
        <Typography variant="body1" paragraph>
          Khi Khách hàng điền đủ các thông tin yêu cầu, đơn đặt hàng của Khách hàng đã hoàn tất.
        </Typography>
      </Box>
    </Container>
  );
}
