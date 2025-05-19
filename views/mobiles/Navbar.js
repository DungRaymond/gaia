import * as React from 'react';
import Grid from "@mui/material/Grid2"
import MenuIcon from '@mui/icons-material/Menu';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Image from 'next/image';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import { useRouter } from 'next/router'
import Fade from '@mui/material/Fade';
import Backdrop from '@mui/material/Backdrop';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Montserrat } from 'next/font/google';


const mont = Montserrat({
  subsets: ['latin'],
  display: 'swap',
})


export default function NavbarMobileView() {
  const router = useRouter()

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const style = {
    position: 'absolute',
    top: '0',
    right: '0',
    width: `calc(64vw)`,
    bgcolor: 'background.paper',
    boxShadow: 24,
    padding: '24px',
  };
  

  return(
    <>
      <Grid container alignContent={"center"} alignItems="center" justifyContent="space-between"
        sx={{
          padding: '6px 0px',
          // bgcolor: '#ada399'
        }}
      >
      
        <Grid container size={1} justifyContent={"center"} >
          <button onClick={(e) => {
            e.preventDefault();
            handleOpen();
          }}>
            <MenuIcon sx={{fontSize: '32px', paddingLeft: '6px'}}>

            </MenuIcon>
          </button>
          <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
            closeAfterTransition
            slots={{ backdrop: Backdrop }}
            slotProps={{
              backdrop: {
                timeout: 500,
              },
            }}
          >
            <Fade in={open}>
              <Box sx={style}>
                <Grid container direction={'column'} alignItems={'flex-start'} justifyContent={'space-between'}>
                  <MenuButton href="/" router={router}>
                    <span className={mont.className}>
                      Trang chủ
                    </span>
                  </MenuButton>

                  <MenuButton href="/about" router={router}>
                    <span className={mont.className}>
                      Giới Thiệu
                    </span>
                  </MenuButton>

                  
                  <MenuButton>
                    <Grid container justifyContent={'space-between'}>
                      <span className={mont.className}>
                        Sản Phẩm
                      </span>
                      <KeyboardArrowDownIcon xs={{fontSize: '2rem', marginLeft:'20px'}}>

                      </KeyboardArrowDownIcon>

                    </Grid>
                  </MenuButton>
                  

                </Grid>


                

              </Box>

            </Fade>
          </Modal>
        </Grid>


        {/* <Grid container size={10} id="navbar-mobile-logo" justifyContent={"center"} alignItems={'center'}
            sx={{}} >
          <button onClick={(e) => {
            e.preventDefault();
            router.push('/')
          }}>
            
            <Image src={'/gaia-mono-enhanced.png'} alt='logo' sizes='(max-width: 200px) 16vw 33vw' width={0} height={0} 
                  style={{objectFit: "contain",
                          width: "132px", height: 'auto'
                  }}/>
          </button>
        </Grid> */}
        <Grid
          container
          id="navbar-mobile-logo"
          justifyContent="center"
          alignItems="center"
          sx={{ height: '100%' }} // đảm bảo có chiều cao để alignItems hoạt động
        >
          <Grid item>
            <button
              onClick={(e) => {
                e.preventDefault();
                router.push('/');
              }}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Image
                src="/gaia-mono-enhanced.png"
                alt="logo"
                sizes="(max-width: 200px) 16vw 33vw"
                width={132}
                height={0}
                style={{
                  objectFit: 'contain',
                  width: '132px',
                  height: 'auto',
                  display: 'block',
                }}
              />
            </button>
          </Grid>
        </Grid>


        <Grid size={1}>


        </Grid>


        {/* <Grid container item xs={1} justifyContent={"center"}>
          <button onClick={(e) => {
            e.preventDefault();
            router.push('/cart')
          }}>
              <ShoppingCartIcon sx={{fontSize: '32px', paddingRight: '4px'}}>

              </ShoppingCartIcon>
          </button>
        </Grid> */}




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

function MenuButton (props) {
  return (
    <button className='menubtn' onClick={(event) => {
      event.preventDefault();
      if(props.router) {
        props.router.push(props.href)
      }
    }}>
      {props.children}
      <style jsx>{`
        .menubtn {
          color: rgba(97, 103, 122, 0.9);
          background-color: transparent;
          outline: none;
          border: none;
          font-weight: 500;
          font-size: 1.6rem;
          font-family: 'Montserrat';
          text-transform: uppercase;
          padding-top: 16px;
          margin-bottom: 4px;
        }

      `}</style>
    </button>
  )
}