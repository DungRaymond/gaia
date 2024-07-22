// import * as React from 'react';
import Image from 'next/image'
import { Grid, Typography } from "@mui/material"
import useMediaQuery from '@mui/material/useMediaQuery';

export default function HomeBrowserView() {
  const dtWidthMatches = useMediaQuery('(max-width: 560px)', {defaultMatches: false})
  return (
    <>
      <Grid container alignItems={'center'} justifyContent={'center'} spacing={0}>
        <video width={0} height={0} sizes="100vw" 
              autoPlay playsInline muted loop preload='true' 
              style={{zIndex: -99, 
                      width: '99%', height: 'auto',
                      padding: '0 auto'
              }}>
          <source src='https://res.cloudinary.com/da624thia/video/upload/v1721231392/gaia/video1_webm.webm' type='video/mp4' />
        </video>
        {/* <div width={1549} height={748} style={{position: 'relative', zIndex: 99, backgroundColor: 'rgba(0, 0, 0, 0.9)'}}>
            
        </div> */}
        <Grid item alignItems={'center'} justifyContent={'stretch'} lg={12} >
          <p style={{position: 'relative', display: 'block',
              top: '-80vh', left: '13vw', fontSize: '1em',
              color: 'rgba(0,0,0,0.7)', fontWeight: 300}}>
            DERMAGENETIC VIETNAM
          </p>

        </Grid>
        <p style={{position: 'relative', display: 'block',
            top: '-80vh', left: '8vw', fontSize: '2em',
            color: 'rgba(0,0,0,0.6)'}}>
          Hồi phục sức khoẻ làn da
        </p>
      </Grid>
      
      <Grid container alignItems={'center'} justifyContent={'space-between'} 
        direction={'row'} spacing={0}
        style={{backgroundColor: '#fff', padding: "calc(2vw - 6px) 0",
          position: 'relative', top: -116,
          zIndex: 10, fontSize: !dtWidthMatches? "calc(2vw - 12px)" : 'calc(1em + 1vw)'
        }}>
        <Grid container item lg={4} md={3} alignItems={'center'} justifyContent={'center'} spacing={0}>
          <Image alt='icon1' src={'/1-3.png'} width={0} height={0} sizes='100vw'
                style={{zIndex: -99, 
                  width: dtWidthMatches? 'calc(1em + 2vw)' : 'calc(3em + 2vw)', height: 'auto',
                  padding: '0 auto', marginLeft: 0
                  }}/>
          <p>CHỐNG LÃO HOÁ HIỆU QUẢ HƠN</p>
        </Grid>
        <Grid container item lg={4} md={3} alignItems={'center'} justifyContent={'center'} spacing={0}>
          <Image alt='icon2' src={'/2-2.png'} width={0} height={0} sizes="100vw" 
                style={{zIndex: -99, 
                  width: dtWidthMatches? 'calc(1em + 2vw)' : 'calc(3em + 2vw)', height: 'auto',
                  padding: '0 auto'
                  }}/>
          <p>TĂNG CƯỜNG CHỨC NĂNG TẾ BÀO DA</p>
        </Grid>
        <Grid container item lg={4} md={3} alignItems={'center'} justifyContent={'center'} spacing={0}>
          <Image alt='icon3' src={'/3-2.png'} width={0} height={0} sizes='100vw'
                style={{zIndex: -99, 
                  width: dtWidthMatches? 'calc(1em + 2vw)' : 'calc(3em + 2vw)', height: 'auto'
                  }} />
          <p>NGHIÊN CỨU KHOA HỌC CHUYÊN SÂU</p>
        </Grid>
      </Grid>

      <Grid container alignItems={'center'} justifyContent={'center'} spacing={0}
          style={{position: 'relative', top: "calc(-150px)",
          }}>
            <Image width={0} height={0} sizes="100vw" src={'/banner/banner1.png'} alt='banner-home'
              style={{width: '99%', height: 'auto'}} /> 
      </Grid>
    </>
  );
}
