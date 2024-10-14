/* eslint-disable @next/next/no-img-element */
import { Grid, Paper, Slide, Typography, Button, Box } from "@mui/material";
import Image from 'next/image'
import { useRef, useState, useCallback } from 'react'
import { Montserrat } from "next/font/google";
import { Montserrat_Alternates } from "next/font/google";
import { useRouter } from 'next/router'
import Link from "next/link";
import useMediaQuery from "@mui/material/useMediaQuery";

const mont = Montserrat({
  subsets: ['latin'],
  display: 'swap',
})

const montalte = Montserrat_Alternates({
  weight: '700',
  subsets: ['latin'],
  display: 'swap'
})

export default function HomeMobileView() {
  const router = useRouter();
  const bannerList = [
    '/banner/banner1.jpg',
    '/banner/banner2.jpg',
    '/banner/banner3.jpg'
  ]
  const containerRef = useRef(null);
  const mbScreenMatch = useMediaQuery('(max-width: 432px)', {defaultMatches: true})

    return (
        <>
          <Grid container alignItems={'center'} justifyContent={'center'} spacing={0}>
            {/* <Box sx={{
                  width: `calc(99vw)`,
                  height: `calc(80vh)`,
                  position: 'relative',
                  margin: 0,
                  padding: 0,
                  zIndex: -99
            }}>
              <video width={'auto'} height={'80vh'} sizes='100vw' autoPlay playsInline muted loop preload='true'
                style={{width: 'auto', height: '80vh',
                      padding: '0 auto'
                }}>
                <source src='https://res.cloudinary.com/da624thia/video/upload/v1721231392/gaia/video1_webm.webm' type='video/mp4' />
              </video>

            </Box> */}

            <video autoPlay playsInline muted loop preload='true' 
                    style={{width: 'auto', height: '80vh',
                      }}>
                <source src='https://res.cloudinary.com/da624thia/video/upload/v1721231392/gaia/video2.mp4' type='video/mp4' />
              </video>
          </Grid>

          <Grid container alignItems={'center'} justifyContent={'center'} spacing={0}
              style={{position: 'relative', padding: '0 8px', overflow: 'hidden'
              }}>
              {/* <Box sx={{
                  width: `calc(99vw)`,
                  height: `calc(60vh)`,
                  position: 'relative',
                  margin: 0,
                  padding: 0,
                  zIndex: -99
              }}>
              </Box> */}
              <img alt='banner-home' src={'https://res.cloudinary.com/da624thia/image/upload/v1721239381/gaia/banner/banner-home-5_1.png'} 
                  style={{width: 'auto', height: mbScreenMatch?'500px':'600px', zIndex: -99,
                      position: 'relative', 
                  }}/>
              <Box
                style={{position: 'relative', zIndex: 99,
                    top: mbScreenMatch?'-430px':'-400px'
                }}  
              >
                <p style={{textAlign: 'center', color: '#777',
                    fontSize: '0.9em', fontWeight: 400
                }}>
                  VÌ SAO CHỌN
                </p>
                <br/>
                <h4 style={{textAlign: 'center', fontFamily: ['Inter', 'Helvetica', 'sans-serif'],
                    fontSize: '1.3em', fontWeight: 300
                }}>
                  SẢN PHẨM GỐC SINH HỌC CỦA DERMAGENETIC
                </h4>
                <br/>
                <p style={{textAlign: 'center', fontFamily: ['Inter', 'Helvetica', 'sans-serif'],
                    fontSize: '0.9em'
                }}>
                  Tại Dermagenic, chúng tôi kết hợp khoa học với việc bảo tồn và tăng cường các cơ chế sinh lý - hai lực lượng dường như đối lập nhau. Môi trường mô phỏng sinh học được tạo ra kết hợp và góp phần tạo ra sự cân bằng năng lượng tế bào để mang lại kết quả rõ ràng!
                </p>
                <br/>
                <p style={{textAlign: 'center', fontFamily: ['Inter', 'Helvetica', 'sans-serif'],
                    fontSize: '0.9em'
                }}>
                  Bởi vì sự biến đổi của làn da bắt đầu bằng việc phục hồi sức khỏe của từng tế bào
                </p>
                <br/>
                <Grid container item justifyContent={'center'}>
                  <Link href="/about" style={{textAlign: 'center', fontFamily: ['Inter', 'Helvetica', 'sans-serif'],
                      fontSize: '0.8em', borderBottom: '#777 2px solid', width: 'auto', display: 'inline-block',
                      padding: '0 auto'}}>
                    Hiểu thêm về chúng tôi
                  </Link>
                </Grid>
              </Box>
                

          </Grid>
        
        </>
      )

}






