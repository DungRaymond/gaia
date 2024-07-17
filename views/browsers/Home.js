// import * as React from 'react';
import Image from 'next/image'
import { Grid, Typography } from "@mui/material"

export default function HomeBrowserView() {

  return (
    <>
      <Grid container alignItems={'center'} justifyContent={'stretch'} lg={12} spacing={0}>
        <video width={1549} height={748} autoPlay playsInline muted loop preload='true' style={{zIndex: -99}}>
          <source src='https://res.cloudinary.com/da624thia/video/upload/v1721231318/gaia/video1.mp4' type='video/mp4' />
        </video>
        {/* <div width={1549} height={748} style={{position: 'relative', zIndex: 99, backgroundColor: 'rgba(0, 0, 0, 0.9)'}}>
            
        </div> */}
        <Grid item alignItems={'center'} justifyContent={'stretch'} lg={12} spacing={0}>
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

      <Grid container alignItems={'center'} justifyContent={'stretch'} direction={'row'} lg={11} spacing={0}
        style={{backgroundColor: '#fff', padding: "10px 2px",
          position: 'relative', top: -116,
          zIndex: 10
        }}>
        <Grid container item lg={4} alignItems={'center'} justifyContent={'flex-start'} spacing={0}>
          <Image alt='icon1' src={'/1-3.png'} width={74} height={74} />
          <p>CHỐNG LÃO HOÁ HIỆU QUẢ HƠN</p>
        </Grid>
        <Grid container item lg={4} alignItems={'center'} justifyContent={'flex-start'} spacing={0}>
          <Image alt='icon1' src={'/2-2.png'} width={74} height={74} />
          <p>TĂNG CƯỜNG CHỨC NĂNG TẾ BÀO DA</p>
        </Grid>
        <Grid container item lg={4} alignItems={'center'} justifyContent={'center'} spacing={0}>
          <Image alt='icon1' src={'/3-2.png'} width={74} height={74} />
          <p>CÔNG NGHỆ NGHIÊN CỨU CHUYÊN SÂU</p>
        </Grid>
      </Grid>

      <Grid container alignItems={'center'} justifyContent={'center'} lg={11} spacing={0}
          style={{backgroundColor: 'rgba(0,0,0,0.3)', position: 'relative',
              top: -158,
          }}>
            <Image width={1549} height={555} src={'https://res.cloudinary.com/da624thia/image/upload/v1721239381/gaia/banner/banner-home-5_1.png'} alt='banner-home' /> 
      </Grid>
    </>
  );
}
