import { Link as RouterLink, Outlet } from 'react-router'
import { Box, Chip, Container, Link, Stack, Typography } from '@mui/material'
import StarIcon from '@mui/icons-material/Star'
import ThemeToggle from './ThemeToggle'
import { useAppStore } from '../store/useAppStore'
import { selectFavoritesCount } from '../store/selectors'

function Layout() {
    const favoritesCount = useAppStore(selectFavoritesCount)

    return (
        <Container maxWidth="lg" sx={{ py: 3 }}>
            <Box component="header" sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 2,
                    mb: 3,
                }}
            >
                <Box>
                    <Typography variant="h5" component="h1" fontWeight="bold">
                        <Link component={RouterLink} to="/" color="inherit" underline="none">
                            Earthquake Dashboard
                        </Link>
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Live data · USGS earthquake catalog
                    </Typography>
                </Box>

                <Stack direction="row" spacing={1} alignItems="center">
                    <Chip icon={<StarIcon />} label={`Favorites: ${favoritesCount}`} variant="outlined" size="small"/>
                    <ThemeToggle />
                </Stack>
            </Box>

            <Stack component="main" spacing={3}>
                <Outlet />
            </Stack>
        </Container>
    )
}

export default Layout