import * as React from 'react';
import { Typography } from "@mui/material"
import Grid from "@mui/material/Grid2"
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
    <Grid container spacing={0} alignItems="center" justifyContent="center" height={100} sx={{
      fontFamily: 'Source Sans Pro',
      fontSize: "calc(14px)",
      fontWeight: 600,
    }}>
      <Grid size={{ lg: 1.5 }} alignItems={'center'} justifyContent={'center'}>
        <Image src={'/gaia-mono.png'} alt='logo' sizes='(max-width: 200px) 16vw 33vw' width={224} height={56} 
        style={{objectFit: "contain", marginTop: 20, marginLeft: 0}}/>
      </Grid>
        
      <Grid container size={{ lg: 7 }} alignItems={'center'} justifyContent={'flex-start'}>
        <Grid size={{ md: 1.4 }} alignItems={'center'}>
          <Link href={'/'}              className='nav-link'>Trang chính</Link>
        </Grid>
        <Grid size={{ md: 1 }} alignItems={'center'}>
          <Link href={'/shop'}          className='nav-link'>Shop <img src={'/triangle.png'} width={8} /></Link> 
        </Grid>
        <Grid size={{ md: 1.4 }} alignItems={'center'}>
          <Link href={'/professional'}  className='nav-link'>Chuyên gia <img src={'/triangle.png'} width={8} /></Link> 
        </Grid>
        <Grid size={{ md: 1 }} alignItems={'center'}>
          <Link href={'/education'}     className='nav-link'>Tư vấn</Link> 
        </Grid>
        <Grid size={{ md: 2 }} alignItems={'center'}>
          <Link href={'/about'}         className='nav-link'>Về chúng tôi</Link> 
        </Grid>
        

      </Grid>

      <Grid size={{ lg: 1 }} alignItems={'center'} justifyContent={'center'}>
          <Button style={{color: '#000', marginRight: 0}}>VND</Button>
      </Grid>
    </Grid>
  )
}
