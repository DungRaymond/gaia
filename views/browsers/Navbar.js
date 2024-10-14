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
    <Grid container spacing={0} alignItems="center" justifyContent="space-between" height={100} sx={{
      fontSize: "calc(10px + 1vh)",
      fontWeight: 400,
    }}>
      <Grid item container lg={6} md={8} spacing={0} direction={'row'} alignItems={'center'} 
          justifyContent={'space-between'} style={{fontFamily: 'Source Sans Pro', fontWeight: 600,
            fontSize: '14px'
          }}>
        <Image src={'/gaia-mono.png'} alt='logo' sizes='(max-width: 200px) 16vw 33vw' width={224} height={56} 
        style={{objectFit: "contain", marginTop: 14, marginLeft: 0, marginRight: '-24px',fontSize: "calc(2vw - 10px)"
        }}/>
        
        <Link href={'/'}              className='nav-link'>Trang chính</Link>
        <Link href={'/shop'}          className='nav-link'>Shop &#x2C5;</Link> 
        <Link href={'/professional'}  className='nav-link'>Chuyên gia &#x2C5;</Link> 
        <Link href={'/education'}     className='nav-link'>Tư vấn</Link> 
        <Link href={'/about'}         className='nav-link'>Về chúng tôi</Link> 
      </Grid>

      <Grid item container lg={6} md={4} spacing={0} direction={'row'} alignItems={'center'} justifyContent={'flex-end'}>
          <Button style={{color: '#000', marginRight: 0, fontWeight: 400,fontSize: "calc(10px + 1vh)",}}>VND</Button>
      </Grid>
    </Grid>
  )
}
