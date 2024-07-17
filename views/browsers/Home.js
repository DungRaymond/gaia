// import * as React from 'react';
import Image from 'next/image'
import { Grid, Typography } from "@mui/material"

export default function HomeBrowserView() {

  return (
    <>
      <Grid container alignItems={'center'} justifyContent={'stretch'} lg={12} spacing={0}>
        <video width={1549} height={748} autoPlay playsInline muted loop preload='true' style={{zIndex: -99}}>
          <source src='/video1.mp4' type='video/mp4' />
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
    </>
  );
}
