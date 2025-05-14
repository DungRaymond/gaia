import { Box, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2"
import Image from "next/image"
import { Montserrat } from 'next/font/google'
import { Nunito } from 'next/font/google'
import FactoryIcon from '@mui/icons-material/Factory';
import PhoneIcon from '@mui/icons-material/Phone';
import MailIcon from '@mui/icons-material/Mail';
import { useRouter } from 'next/router'

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap'
})
const nunito = Nunito({
  subsets: ['latin'],
  display: 'swap'
})

export default function FooterMobileView(_font) {
  const router = useRouter()
  return (
    <div className="footer_css">
      <br/>
      <Grid container direction="column" bgcolor={'#444'} width={'100vw'} height={'100%'}>
        <Grid size={12}>
          <img alt="logo" src="/gaia-white.png" style={{
              width: '200px', height: 'auto',
              paddingTop: '12px'
          }}  />
        </Grid>


        <Grid container size={12} alignItems={'flex-start'} direction={'column'} justifyContent={'center'} color='#ccd2e8' paddingLeft={'14px'} marginTop={2}>
          <Grid size={'grow'} marginLeft={'2px'} color='#ccd2e8'>
            <Typography id="footer-gaia-title" variant="h6" component="h4" fontSize={'0.9em'} fontWeight={700} className={nunito.className}>
              THÔNG TIN CÔNG TY
            </Typography>
          </Grid>

          <Grid size={7} marginLeft={''} marginTop={1}>
            <Typography id="footer-gaia-title" variant="h6" component="h4" fontSize={'0.8em'} fontWeight={500} className={montserrat.className}>
              CÔNG TY TNHH GAIA VIỆT NAM.
            </Typography>
          </Grid>

          <Grid container size={'grow'} alignItems={'center'} marginLeft={''} marginTop={2}>
            <FactoryIcon sx={{fontSize: '1em'}}>
              
            </FactoryIcon>
            <Typography id="footer-gaia-title" variant="h6" lineHeight={1} component="h4" paddingLeft={'10px'} fontSize={'0.8em'} fontWeight={300} className={montserrat.className}>
              Địa Chỉ: Lô TT16-11, KĐT Văn Phú, phường Phú La, <br/>quận Hà Đông, TP Hà Nội
            </Typography>
          </Grid>

          <Grid container size={'grow'} alignItems={'center'} marginLeft={''} marginTop={1}>
            <PhoneIcon sx={{fontSize: '1em'}}>
              
            </PhoneIcon>
            <Typography id="footer-gaia-title" variant="h6" component="h4" fontSize={'0.8em'} paddingLeft={'8px'} fontWeight={300} className={montserrat.className}>
              Hotline: 0356488883
            </Typography>
          </Grid>

          <Grid container size={'grow'} alignItems={'center'} marginLeft={''} marginTop={1}>
            <MailIcon sx={{fontSize: '1em'}}>

            </MailIcon>
            <Typography id="footer-gaia-title" variant="h6" component="h4" fontSize={'0.8em'} paddingLeft={'8px'} fontWeight={300} className={montserrat.className}>
              Email: info@gaiacosmetics.vn
            </Typography>
          </Grid>
        </Grid>

        <br/>

        
        <Grid container size={12} alignItems={'flex-start'} direction={'column'} justifyContent={'center'} color='#ccd2e8' paddingLeft={'14px'} marginTop={2}>
          <Grid size={'grow'} marginLeft={'2px'} color='#ccd2e8' >
            <Typography id="footer-gaia-title" variant="h6" component="h4" fontSize={'0.95em'} fontWeight={700} className={nunito.className}>
              CHÍNH SÁCH
            </Typography>
          </Grid>
      
          <Grid size={'grow'} marginLeft={'2px'}>
            <FtButton href='/policy/deliver' router={router}>
            <span className={nunito.className}>
              •  chính sách giao hàng

              </span>
            </FtButton>
          </Grid>
          <Grid size={'grow'} marginLeft={'2px'}>
            <FtButton href='/policy/payment' router={router}>
              <span className={nunito.className}>
                •  chính sách thanh toán

              </span>

            </FtButton>
          </Grid>
          <Grid size={'grow'} marginLeft={'2px'} >
            <FtButton href='/policy/purchase' router={router}>
              <span className={nunito.className}>
                •  chính sách mua hàng

              </span>
            </FtButton>
          </Grid>
          <Grid size={'grow'} marginLeft={'2px'} >
            <FtButton href='/policy/security' router={router}>
              <span className={nunito.className}>
                •  chính sách bảo mật

              </span>
            </FtButton>
          </Grid>
        </Grid>
      </Grid>
      <br/>
      <br/>
    </div>
  )
}

function FtButton (props) {
  return (
    <button className='ft_btn' onClick={(event) => {
      event.preventDefault();
      if(props.router) {
        props.router.push(props.href)
      }
    }}>
      {props.children}
      <style jsx>{`
      .footer_css {
        
      }
        .ft_btn {
          color: #ccd2e8;
          font-size: 0.9rem;
          background-color: transparent;
          outline: none;
          border: none;
          font-weight: 300;
          font-family: 'Montserras';
          text-transform: uppercase;
          padding-top: 4px;
          margin-bottom: 2px;
        }

      `}</style>
    </button>
  )
}