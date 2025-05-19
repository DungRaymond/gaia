/* eslint-disable @next/next/no-img-element */
import { Paper, Slide, Typography, Button, Box } from "@mui/material";
import Grid from "@mui/material/Grid2"
import Image from 'next/image'
import { useRef, useState, useCallback } from 'react'
import { Montserrat } from "next/font/google";
import { Montserrat_Alternates } from "next/font/google";
import { useRouter } from 'next/router'
import Link from "next/link";
import useMediaQuery from "@mui/material/useMediaQuery";
import ProductList from '../../products/ProductList.js'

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
          {/* <Grid container alignItems={'center'} justifyContent={'center'} marginTop={1}>
            <video autoPlay playsInline muted loop preload='auto' 
                    style={{width: 'calc(100vw - 20px)', height: 'auto',
                        
                      }}>
                <source src='https://res.cloudinary.com/da624thia/video/upload/v1731922342/gaia/video2_2.mp4' type='video/mp4' />
              </video>
          </Grid> */}
          <Grid container style={{ padding: 0, margin: 0, marginTop: '15px' }} alignItems="center" justifyContent="center">
            <video
              autoPlay
              playsInline
              muted
              loop
              preload="auto"
              style={{
                width: '100vw',
                height: 'auto',
                display: 'block',
              }}
            >
              <source
                src="https://res.cloudinary.com/da624thia/video/upload/v1731922342/gaia/video2_2.mp4"
                type="video/mp4"
              />
            </video>
          </Grid>



          <Grid container alignItems={'center'} justifyContent={'center'}
              style={{position: '', padding: '0 14px', overflow: 'hidden', height: mbScreenMatch?'500px':'600px'
              }}>

              <img alt='banner-home' src={'https://res.cloudinary.com/da624thia/image/upload/v1721239381/gaia/banner/banner-home-5_1.png'} 
                  style={{width: 'auto', height: mbScreenMatch?'500px':'600px', zindex: -99,
                      position: 'relative', 
                  }}/>
              <Box
                style={{position: 'relative', zindex: 99,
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
                  SẢN PHẨM BIOMIMETIC CỦA DERMAGENETIC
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
               
                <Grid container justifyContent={'center'} style={{marginTop: 10}}>
                  <Link href="/about" style={{textAlign: 'center', fontFamily: ['Inter', 'Helvetica', 'sans-serif'],
                      fontSize: '0.8em', borderBottom: '#777 2px solid', width: 'auto', display: 'inline-block',
                      padding: '0 auto'}}>
                    Hiểu thêm về chúng tôi
                  </Link>
                </Grid>
              </Box>
          </Grid>



{/*  list sản Phẩm */}

{/* <hr/>
      <ProductList />
<hr/> */}

          

        
        <Grid container alignItems={'center'} alignContent={'center'} justifyContent={'center'} marginTop={8} marginBottom={10}>
          <Grid size={12}>
            <p style={{textAlign: 'center', color: '#000',
                    fontSize: '0.9em', fontWeight: 400,
                    fontFamily: ['Inter', 'Helvetica', 'sans-serif']
                }}>
                  SẢN PHẨM BIOMIMETIC
            </p>
          </Grid>
         
          <Grid size={12}>
            <p style={{textAlign: 'center', color: '#000',
                    fontSize: '1.8em', fontWeight: 500,
                    fontFamily: ['Inter', 'Helvetica', 'sans-serif']
                }}>
                  BÁN CHẠY NHẤT
            </p>
          </Grid>
        </Grid>


        <Grid container alignItems={'center'} justifyContent={'center'} marginBottom={16}>
          <Grid size={5.5}>
            <button onClick={(e) => {
              e.preventDefault();
              router.push('/products/botanical')
            }}>

              <img alt='product' src='https://res.cloudinary.com/da624thia/image/upload/v1721993389/gaia/shelf-small/Botanical-460x690.jpg'
                style={{ maxWidth: "100%" }}/>

            </button>
              <p style={{textAlign: 'start', color: '#000',
                      fontSize: '15px', fontWeight: 500,
                      fontFamily: ['Inter', 'Helvetica', 'sans-serif']
                }}>
                  Bọt Rửa Rặt Botanical
              </p>
          </Grid>
          <Grid size={5.5}>
          <button onClick={(e) => {
              e.preventDefault();
              router.push('/products/daily')
            }}>
              <img alt='product' src='https://res.cloudinary.com/da624thia/image/upload/v1721993389/gaia/shelf-small/Daily_1-460x690.jpg'
                style={{ maxWidth: "100%" }} zindex='-99' />
          </button>
                <p style={{textAlign: 'center', color: '#000',
                        fontSize: '15px', fontWeight: 500,
                        fontFamily: ['Inter', 'Helvetica', 'sans-serif']
                  }}>
                    Daily Microexfoliant AM-PM
                </p>
          </Grid>
          <Grid size={5.5}>
          <button onClick={(e) => {
              e.preventDefault();
              router.push('/products/nzyme')
            }}>

              <img alt='product' src='https://res.cloudinary.com/da624thia/image/upload/v1721993389/gaia/shelf-small/Nzyme_1-460x690.jpg'
                style={{ maxWidth: "100%" }}/>

            </button>
                <p style={{textAlign: 'center', color: '#000',
                        fontSize: '15px', fontWeight: 500,
                        fontFamily: ['Inter', 'Helvetica', 'sans-serif']
                  }}>
                    Tinh Chất Nzyme 
                </p>
          </Grid>
          <Grid size={5.5}>
          <button onClick={(e) => {
              e.preventDefault();
              router.push('/products/botolift')
            }}>
              <img alt='product' src='https://res.cloudinary.com/da624thia/image/upload/v1721993388/gaia/shelf-small/Botolift_1-460x690.jpg'
                style={{ maxWidth: "100%" }}/>
          </button>
                <p style={{textAlign: 'center', color: '#000',
                        fontSize: '15px', fontWeight: 500,
                        fontFamily: ['Inter', 'Helvetica', 'sans-serif']
                  }}>
                    Kem Botolift AM-PM
                </p>
          </Grid>
        </Grid>
        
        <Grid container alignItems={'center'} justifyContent={'center'} marginBottom={16}>

          <Grid fontSize={11.5}>
            <img alt='product' src='https://res.cloudinary.com/da624thia/image/upload/v1731924710/gaia/shelf-small/banner_vit-c_png-1-800x800.png'
                style={{ maxWidth: "100%" }}/>
                
          </Grid>
         
          <Grid size={11.5}>
            <p style={{textAlign: 'start', color: '#000',
                      fontSize: '16px', fontWeight: 400,
                      fontFamily: ['Inter', 'Helvetica', 'sans-serif']
                  }}>
                    INSIDE OUR
              </p>
            <p style={{textAlign: 'start', color: '#000',
                    fontSize: '24px', fontWeight: 400,
                    fontFamily: ['Inter', 'Helvetica', 'sans-serif']
                }}>
                  VITAMIN C RANGE
            </p>

            <br/>

            <p style={{textAlign: 'start', color: '#000',
                        fontSize: '12px', fontWeight: 500,
                        fontFamily: ['Inter', 'Helvetica', 'sans-serif']
                  }}>
                Vitamin C là đồng minh của chúng ta chống lại các gốc tự do, được tạo ra bởi các yếu tố ngoại sinh gây lão hóa sớm. Nhưng mỗi loại da có nhu cầu riêng.
                    
            </p>
            <br/>
            <p style={{textAlign: 'start', color: '#000',
                        fontSize: '12px', fontWeight: 500,
                        fontFamily: ['Inter', 'Helvetica', 'sans-serif']
                  }}>
                
                Tại Dermagenetic, chúng tôi đã phát triển nhiều dạng vitamin C khác nhau để đáp ứng nhu cầu của từng người và đạt hiệu quả chống oxy hóa tối đa.
                    
            </p>
            <br/>
            <hr/>
            <br/>
            <br/>
          </Grid>

          <Grid size={11.5}>
              <img alt='product' src='https://res.cloudinary.com/da624thia/image/upload/v1731924718/gaia/shelf-small/banner_vit-a_png-800x800.png'
            style={{ maxWidth: "100%" }}/>
          </Grid>
          <Grid size={11.5}>
                <p style={{textAlign: 'end', color: '#000',
                          fontSize: '16px', fontWeight: 400,
                          fontFamily: ['Inter', 'Helvetica', 'sans-serif']
                      }}>
                        INSIDE OUR
                </p>
                <p style={{textAlign: 'end', color: '#000',
                        fontSize: '24px', fontWeight: 400,
                        fontFamily: ['Inter', 'Helvetica', 'sans-serif']
                    }}>
                      VITAMIN A
                </p>

                <br/>

                <p style={{textAlign: 'end', color: '#000',
                            fontSize: '12px', fontWeight: 500,
                            fontFamily: ['Inter', 'Helvetica', 'sans-serif']
                      }}>
                    Retinol (vitamin A) là một trong những thành phần chống lão hóa hoạt động nổi tiếng và thiết yếu nhất. Đặc biệt cần thiết vì nó có khả năng điều trị một số vấn đề liên quan đến sức khỏe tế bào của da, chẳng hạn như nếp nhăn, vết nhăn, vết thâm, tông màu không đồng đều và xỉn màu.
                </p>
                <br/>
                <p style={{textAlign: 'center', color: '#000',
                            fontSize: '12px', fontWeight: 500,
                            fontFamily: ['Inter', 'Helvetica', 'sans-serif']
                      }}>
                  Tại Dermagenetic, chúng tôi đã phát triển các sản phẩm chăm sóc da khác nhau với vitamin A giúp kích thích sản xuất tế bào da mới và cải thiện sức khỏe làn da. Chúng phục hồi hàng rào và độ dày của lớp biểu bì và bảo vệ da khỏi các vấn đề trong tương lai.
                </p>
                <br/>
                <hr/>
                <br/>
                <br/>
          </Grid>

        </Grid>

        <style jsx>{`
      
          button {
            outline: none;
            background-color: transparent;
            border: none;
            color: #35155D;
            display: flex;
            justify-self: center;
          }

        `}
        </style>
        </>
      )

}






