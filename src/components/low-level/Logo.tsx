import React from 'react'
import PixleLogo from '../../assets/pixle-square.svg?react'
import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import border_white from '../../assets/logo-border-white.png'
import border_black from '../../assets/logo-border.png'

const Logo = () => {
    const theme = useTheme();

    return (
        <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 1,
            m: `0 ${theme.spacing(3)}`
        }}>
            <PixleLogo className='logo'
                height={theme.spacing(4)}
                width='auto'
                style={{
                    fill: theme.palette.divider,
                    stroke: theme.palette.divider,
                    boxSizing: 'content-box',
                    padding: '0 67%',
                    borderImage: `url(${theme.palette.mode === 'dark' ? border_white : border_black}) 2 4 / 10% 33% / 0 space`,
                }} />
            <Typography
            variant='h1'
            fontFamily="'Permanent Marker', cursive"
            fontSize={theme.spacing(3)}
            >Pixle</Typography>
        </Box>
    )
}

export default Logo