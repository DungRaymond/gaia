// import * as React from 'react';
import Image from 'next/image'
import { Grid, Typography } from "@mui/material"
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';

export default function HomeBrowserView() {

  return (
    <>
      <Grid lg={12} spacing={1}>
        <Card sx={{maxWidth: 1300}} >
          <CardMedia
            sx={{ height: 730 }}
            component={'video'}
            src='/video1.mp4'
            title="video1"
            autoPlay
            />

        </Card>
      </Grid>
    </>
  );
}
