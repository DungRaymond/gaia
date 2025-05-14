import React from 'react';
import { Container, Typography, Box, Divider, List, ListItem, ListItemText, Grid } from '@mui/material';

export default function Page() {
  return (
    <Container maxWidth="md" sx={{ padding: '20px', backgroundColor: '#f9f9f9' }}>
      <Typography variant="h3" gutterBottom textAlign="center">
        CHÍNH SÁCH BẢO MẬT
      </Typography>
      <Divider sx={{ margin: '16px 0' }} />

      <Box>
        <Typography variant="body1" paragraph>
          Cảm ơn bạn đã truy cập vào website của Gaia Việt Nam.
        </Typography>
        
        <Typography variant="body1" paragraph>
          Tại Gaia, chúng tôi luôn đề cao tính trung thực, minh bạch và cam kết bảo mật những thông tin cá nhân của khách hàng. Chúng tôi xây dựng “Chính Sách Bảo Mật” để thể hiện giá trị cốt lõi và cam kết bảo vệ thông tin cá nhân của khách hàng.
        </Typography>

        <Typography variant="h5" gutterBottom>
          1. CHÚNG TÔI LÀ AI?
        </Typography>
        <Typography variant="body1" paragraph>
          Gaia Cosmeceuticals là đơn vị phân phối độc quyền các sản phẩm cao cấp tới từ những thương hiệu mỹ phẩm nổi tiếng trên thế giới nhằm đáp ứng nhu cầu chăm sóc da, đồng thời hỗ trợ điều trị chuyên sâu.
        </Typography>

        <Typography variant="h5" gutterBottom>
          2. THÔNG TIN CÁ NHÂN LÀ GÌ?
        </Typography>
        <Typography variant="body1" paragraph>
          “Thông tin cá nhân” trong chính sách bảo mật của Gaia bao gồm những thông tin nhận diện trực tiếp hoặc gián tiếp về khách hàng như tên, địa chỉ, số điện thoại, email...
        </Typography>

        <Typography variant="h5" gutterBottom>
          3. MỤC ĐÍCH, PHẠM VI SỬ DỤNG THÔNG TIN
        </Typography>
        <Typography variant="body1" paragraph>
          Chúng tôi chỉ thu thập thông tin cá nhân khi khách hàng tự nguyện cung cấp. Thông tin sẽ được sử dụng để liên hệ với khách hàng và phục vụ mục đích cung cấp dịch vụ.
        </Typography>

        <Typography variant="h5" gutterBottom>
          4. SỬ DỤNG COOKIE
        </Typography>
        <Typography variant="body1" paragraph>
          Cookie là tập tin văn bản nhỏ được sử dụng để nhận dạng người dùng và lưu lại một số thông tin khi khách hàng truy cập vào trang web của chúng tôi.
        </Typography>

        <Typography variant="h5" gutterBottom>
          5. THỜI GIAN LƯU TRỮ THÔNG TIN
        </Typography>
        <Typography variant="body1" paragraph>
          Chúng tôi lưu trữ thông tin cá nhân của khách hàng trong hệ thống nội bộ với thời gian lưu trữ phụ thuộc vào mục đích thu thập.
        </Typography>

        <Typography variant="h5" gutterBottom>
          6. PHƯƠNG TIỆN ĐỂ NGƯỜI DÙNG CHỈNH SỬA DỮ LIỆU CÁ NHÂN
        </Typography>
        <Typography variant="body1" paragraph>
          Khách hàng có thể chỉnh sửa thông tin cá nhân của mình qua các phương tiện liên lạc: Hotline, Email, Website, Facebook.
        </Typography>

        <Typography variant="h5" gutterBottom>
          7. CAM KẾT BẢO MẬT THÔNG TIN KHÁCH HÀNG
        </Typography>
        <Typography variant="body1" paragraph>
          Gaia cam kết bảo mật thông tin khách hàng tuyệt đối, tuân thủ các quy định pháp luật và các nguyên tắc bảo mật quốc gia.
        </Typography>

        <Typography variant="h5" gutterBottom>
          8. ĐỊA CHỈ ĐƠN VỊ THU THẬP VÀ QUẢN LÝ THÔNG TIN CÁ NHÂN
        </Typography>
        <Typography variant="body1" paragraph>
          Gaia Cosmeceuticals – Địa chỉ: Lô TT16-11, KĐT Văn Phú, phường Phú La, quận Hà Đông, TP Hà Nội
        </Typography>
      </Box>
    </Container>
  );
}
