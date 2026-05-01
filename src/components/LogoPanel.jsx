import Box from '@mui/material/Box';
import logoUrl from '../../attachments/Logo for screen.png';

export default function LogoPanel() {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: { xs: 'center', md: 'flex-start' },
      }}
    >
      <Box
        component="img"
        src={logoUrl}
        alt="xtrategie"
        sx={{
          width: 'min(100%, 430px)',
          height: 'auto',
          objectFit: 'contain',
        }}
      />
    </Box>
  );
}
