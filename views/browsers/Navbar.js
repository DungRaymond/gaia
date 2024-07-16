import * as React from 'react';
import { Grid, Typography } from "@mui/material"
import Link from 'next/link';
// import PhoneIcon from '@mui/icons-material/Phone';
// import MailIcon from '@mui/icons-material/Mail';
import Image from 'next/image'
import Button from '@mui/material/Button';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    black: {
      main: 'transparent',
      light: '#E9DB5D',
      dark: '#000',
      contrastText: '#242105',
    },
  },
});


export default function NavbarBrowserView() {

  return(
    <Grid container spacing={0} alignItems="center" justifyContent="stretch" height={100} sx={{
      fontSize: 14,
      fontWeight: 400,
    }}>
      <Grid item container lg={6} spacing={1} direction={'row'} alignItems={'center'} justifyContent={'space-between'}>
        <Image src={'/gaia-mono.png'} alt='logo' width={260} height='100' />
        
        <Link href={'/'}              className='nav-link'>Trang chính</Link>
        <Link href={'/shop'}          className='nav-link'>Mua hàng</Link> 
        <Link href={'/professional'}  className='nav-link'>Chuyên gia</Link> 
        <Link href={'/education'}     className='nav-link'>Tư vấn</Link> 
        <Link href={'/about'}         className='nav-link'>Về chúng tôi</Link> 
      </Grid>

      <Grid item container lg={6} spacing={1} direction={'row'} alignItems={'center'} justifyContent={'flex-end'}>
        
          VND
        

      </Grid>
    </Grid>
  )
}
