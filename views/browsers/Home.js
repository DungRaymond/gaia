/* eslint-disable @next/next/no-img-element */
// import * as React from 'react';
import Image from 'next/image'
import { Typography, Box, Link } from "@mui/material"
import Grid from "@mui/material/Grid2"
import useMediaQuery from '@mui/material/useMediaQuery';

export default function HomeBrowserView() {
  const dtWidthMatches = useMediaQuery('(max-width: 560px)', {defaultMatches: false})
  const textWidthMatches = useMediaQuery('(max-width: 910px', {defaultMatches: false})
  return (
    <>
      <Grid container alignItems={'center'} justifyContent={'center'} spacing={0}>
        <video width={0} height={0} sizes="100vw" 
              autoPlay playsInline muted loop preload='true' 
              style={{zIndex: -99, 
                      width: '99%', height: 'auto',
                      padding: '0 auto'
              }}>
          <source src='https://res.cloudinary.com/da624thia/video/upload/v1721231392/gaia/video2.mp4' type='video/mp4' />
        </video>
        {/* <div width={1549} height={748} style={{position: 'relative', zIndex: 99, backgroundColor: 'rgba(0, 0, 0, 0.9)'}}>
            
        </div> */}
        <Box style={{position: 'relative', zIndex: 99,
              top: 'calc(-50vh)', fontFamily: 'Inter'
        }}>
          <p style={{position: 'relative', display: 'block', textAlign: 'center',
              fontSize: '16px', color: '#fdfdfd', fontWeight: 300}}>
            DERMAGENETIC VIETNAM
          </p>

          <p style={{position: 'relative', display: 'block', textAlign: 'center',
             fontSize: '34px', color: '#fdfdfd'}}>
            Hồi phục sức khoẻ làn da
          </p>

        </Box>
      </Grid>
      
      <Grid container alignItems={'center'} justifyContent={'space-between'} 
        direction={'row'} spacing={0}
        style={{backgroundColor: '#fff', padding: "calc(2vw - 6px) 0",
          position: 'relative', top: -116, fontFamily: 'Noto Sans' ,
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

      <Grid container alignItems={'center'} justifyContent={'center'} spacing={0} id='banner1'
          style={{position: 'relative', top: "calc(-150px)",
          }}>
            <img src={'/banner/banner1.png'} alt='banner-home'
              style={{width: '99%', height: 'auto'}} /> 
            <Box style={{position: 'relative', zIndex: 99,
                  top: textWidthMatches?'-270px':'calc(-300px - 5vw)'
              }}  
            >
              <p style={{textAlign: 'center', color: '#777', fontFamily: 'Source Sans Pro',
                  fontSize: !textWidthMatches? '0.9em' : '0.7em', fontWeight: 400
              }}>
                VÌ SAO CHỌN
              </p>
              <br/>
              <h4 style={{textAlign: 'center', fontFamily: ['Inter', 'Helvetica', 'sans-serif'], color: 'rgba(0,0,0,0.87)',
                  fontSize: !textWidthMatches? '1.3em' : '1.1em', fontWeight: 300, fontFamily: 'Inter'
              }}>
                SẢN PHẨM GỐC SINH HỌC DERMAGENETIC
              </h4>
              <br/>
              <p style={{textAlign: 'center', fontFamily: 'Source Sans Pro', color: 'rgba(0,0,0,0.87)',
                  fontSize: !textWidthMatches? '0.9em' : '0.7em', width: 600
              }}>
                Tại Dermagenic, chúng tôi kết hợp khoa học với việc bảo tồn và tăng cường các cơ chế sinh lý - hai lực lượng dường như đối lập nhau. Môi trường mô phỏng sinh học được tạo ra kết hợp và góp phần tạo ra sự cân bằng năng lượng tế bào để mang lại kết quả rõ ràng!
              </p>
              <br/>
              <p style={{textAlign: 'center', fontFamily: 'Source Sans Pro', color: 'rgba(0,0,0,0.87)',
                  fontSize: !textWidthMatches? '0.9em' : '0.7em'
              }}>
                Bởi vì sự biến đổi của làn da bắt đầu bằng việc phục hồi sức khỏe của từng tế bào
              </p>
              <br/>
              <Grid container item justifyContent={'center'} id='hieuthem'>
                <Link href="/about" style={{textAlign: 'center', fontFamily: ["Source Sans Pro", 'Arial', 'Helvetica', 'sans-serif'],
                    fontSize: '0.8em', borderBottom: '#777 2px solid', width: 'auto', display: 'inline-block',
                    padding: '0 auto', textDecoration: 'none', color: '#000', lineHeight: '14px'}}>
                  Hiểu thêm
                </Link>
              </Grid>
            </Box>

      </Grid>

      {/* SHELF ITEMS */}
      <Grid container alignItems={'center'} justifyContent={'center'} spacing={0}>
        <Grid item sx={12} lg={12} md={12}>
          <Box>
            <p style={{textAlign: 'center', fontFamily: 'Source Sans Pro', fontSize: 14}} >
              SẢN PHẨM GỐC SINH HỌC
            </p>
            <p style={{textAlign: 'center', fontFamily: 'Inter', fontSize: 26}} >
              BÁN CHẠY NHẤT
            </p>

          </Box>
          

        </Grid>
          <Grid item md={4}>
            <HomeShelfItem />
          </Grid>
      </Grid>
    </>
  );
}

function HomeShelfItem() {
  return(
    <>

    </>
  )
}
