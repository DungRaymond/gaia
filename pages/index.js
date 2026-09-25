/* eslint-disable @next/next/no-page-custom-font */
import Head from 'next/head'
import Image from 'next/image'
import styles from '@/styles/Home.module.css'
// import HomeBrowserView from '@/views/browsers/Home'
import useMediaQuery from '@mui/material/useMediaQuery';
import dynamic from 'next/dynamic';


const DynamicBrowserHome = dynamic(() => import('@/views/browsers/Home'), {
  loading: () => <p>Loading...</p>,
})
const DynamicMobileHome = dynamic(() => import('@/views/mobiles/Home'), {
  loading: () => <p>Loading...</p>,
})


export default function Home() {
  const matches = useMediaQuery('(max-width: 896px)')
  // if(!matches) {
  //   return (
  //     <>
  //       <Head>
  //         <title>Gaia Cosmeceuticals</title>
  //         <meta name="description" content="Gaia Cosmeceuticals" />
  //         <meta name="viewport" content="width=device-width, initial-scale=1" />
  //         <link rel="icon" href="/favicon.ico" type="image/gif" sizes='32x32' />
  //       </Head>
  //       <main className={styles.main}>
  //         <DynamicBrowserHome/>
  //       </main>
  //     </>
  //   )
  // } else {
  //   return (
  //     <>
  //       <Head>
  //         <title>Gaia Cosmeceuticals</title>
  //         <meta name="description" content="Gaia Cosmeceuticals" />
  //         <meta name="viewport" content="width=device-width, initial-scale=1" />
  //         <link rel="icon" href="/favicon.ico" type="image/gif" sizes='32x32' />
  //       </Head>
  //       <main>
  //         <DynamicMobileHome>
            
  //         </DynamicMobileHome>
  //       </main>
  //     </>
  //   )
  // }
  return (
    <>
      <Head>
        <title>Gaia Cosmeceuticals</title>
        <meta name="description" content="Gaia Cosmeceuticals" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" type="image/gif" sizes='32x32' />
      </Head>
      <main>
        <DynamicMobileHome>
          
        </DynamicMobileHome>
      </main>
    </>
  )
}


// //ANCHOR - maintainance

// // app/page.tsx
// 'use client';

// import { Box, Container, Typography, LinearProgress } from '@mui/material';
// import { createTheme, ThemeProvider } from '@mui/material/styles';
// import { Spa, AutoAwesome } from '@mui/icons-material';

// const theme = createTheme({
//   palette: {
//     primary: {
//       main: '#d4a5a5',
//       light: '#ffb6c1',
//       dark: '#a87f7f',
//     },
//     secondary: {
//       main: '#e8d5c4',
//     },
//     background: {
//       default: '#faf8f6',
//     },
//   },
//   typography: {
//     fontFamily: '"Playfair Display", "Roboto", "Arial", sans-serif',
//   },
// });

// export default function MaintenancePage() {
//   return (
//     <ThemeProvider theme={theme}>
//       <Box
//         sx={{
//           minHeight: '100vh',
//           background: 'linear-gradient(135deg, #faf8f6 0%, #f5ebe0 50%, #f8e8e8 100%)',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           position: 'relative',
//           overflow: 'hidden',
//           '&::before': {
//             content: '""',
//             position: 'absolute',
//             top: '-10%',
//             right: '-5%',
//             width: '400px',
//             height: '400px',
//             borderRadius: '50%',
//             background: 'radial-gradient(circle, rgba(212, 165, 165, 0.15) 0%, transparent 70%)',
//             animation: 'float 6s ease-in-out infinite',
//           },
//           '&::after': {
//             content: '""',
//             position: 'absolute',
//             bottom: '-10%',
//             left: '-5%',
//             width: '350px',
//             height: '350px',
//             borderRadius: '50%',
//             background: 'radial-gradient(circle, rgba(232, 213, 196, 0.2) 0%, transparent 70%)',
//             animation: 'float 8s ease-in-out infinite reverse',
//           },
//           '@keyframes float': {
//             '0%, 100%': {
//               transform: 'translate(0, 0) scale(1)',
//             },
//             '50%': {
//               transform: 'translate(-20px, 20px) scale(1.05)',
//             },
//           },
//         }}
//       >
//         <Container maxWidth="md">
//           <Box
//             sx={{
//               textAlign: 'center',
//               position: 'relative',
//               zIndex: 1,
//               background: 'rgba(255, 255, 255, 0.7)',
//               backdropFilter: 'blur(10px)',
//               borderRadius: '24px',
//               padding: { xs: '40px 20px', md: '60px 40px' },
//               boxShadow: '0 8px 32px rgba(212, 165, 165, 0.2)',
//               border: '1px solid rgba(255, 255, 255, 0.8)',
//             }}
//           >
//             {/* Logo/Icon */}
//             <Box
//               sx={{
//                 display: 'flex',
//                 justifyContent: 'center',
//                 alignItems: 'center',
//                 gap: 2,
//                 mb: 3,
//                 animation: 'pulse 2s ease-in-out infinite',
//                 '@keyframes pulse': {
//                   '0%, 100%': {
//                     transform: 'scale(1)',
//                   },
//                   '50%': {
//                     transform: 'scale(1.05)',
//                   },
//                 },
//               }}
//             >
//               <Spa sx={{ fontSize: 60, color: 'primary.main' }} />
//               <AutoAwesome sx={{ fontSize: 40, color: 'primary.light' }} />
//             </Box>

//             {/* Heading */}
//             <Typography
//               variant="h2"
//               sx={{
//                 fontWeight: 700,
//                 color: 'primary.dark',
//                 mb: 2,
//                 fontSize: { xs: '2rem', md: '3rem' },
//                 letterSpacing: '0.02em',
//               }}
//             >
//               Đang Bảo Trì
//             </Typography>

//             {/* Subtitle */}
//             <Typography
//               variant="h5"
//               sx={{
//                 color: 'text.secondary',
//                 mb: 4,
//                 fontWeight: 400,
//                 fontSize: { xs: '1.1rem', md: '1.5rem' },
//                 fontFamily: '"Roboto", sans-serif',
//               }}
//             >
//               Chúng tôi đang nâng cấp để mang đến trải nghiệm tốt hơn
//             </Typography>

//             {/* Description */}
//             <Typography
//               variant="body1"
//               sx={{
//                 color: 'text.secondary',
//                 mb: 5,
//                 maxWidth: '600px',
//                 mx: 'auto',
//                 lineHeight: 1.8,
//                 fontSize: { xs: '0.95rem', md: '1.1rem' },
//                 fontFamily: '"Roboto", sans-serif',
//               }}
//             >
//               Website của chúng tôi đang được bảo trì và nâng cấp để phục vụ bạn tốt hơn.
//               <br />
//               Chúng tôi sẽ quay trở lại sớm nhất có thể!
//             </Typography>

//             {/* Progress Bar */}
//             <Box sx={{ maxWidth: '400px', mx: 'auto', mb: 4 }}>
//               <LinearProgress
//                 sx={{
//                   height: 8,
//                   borderRadius: 4,
//                   backgroundColor: 'rgba(212, 165, 165, 0.2)',
//                   '& .MuiLinearProgress-bar': {
//                     borderRadius: 4,
//                     background: 'linear-gradient(90deg, #d4a5a5 0%, #ffb6c1 100%)',
//                   },
//                 }}
//               />
//             </Box>

//             {/* Contact Info */}
//             <Typography
//               variant="body2"
//               sx={{
//                 color: 'text.secondary',
//                 fontFamily: '"Roboto", sans-serif',
//                 '& a': {
//                   color: 'primary.main',
//                   textDecoration: 'none',
//                   fontWeight: 500,
//                   '&:hover': {
//                     textDecoration: 'underline',
//                   },
//                 },
//               }}
//             >
//               Nếu có thắc mắc, vui lòng liên hệ:{' '}
//               <a href="mailto:info@gaiacosmetics.vn">info@gaiacosmetics.vn</a><br/>
//               <a href="tel:+84932471988">Hotline: 0932471988</a>
//             </Typography>
//           </Box>
//         </Container>
//       </Box>
//     </ThemeProvider>
//   );
// }