import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import LoginForm from './LoginForm.jsx';
import LogoPanel from './LogoPanel.jsx';

export default function LoginPage() {
  return (
    <Box
      component="main"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: { xs: 3, md: 6 },
        py: { xs: 5, md: 8 },
        borderTop: '4px solid #bfd1e7',
        bgcolor: 'background.default',
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 960,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr auto 1fr' },
          alignItems: 'center',
          gap: { xs: 4, md: 0 },
        }}
      >
        <LogoPanel />
        <Divider
          orientation="vertical"
          flexItem
          sx={{
            display: { xs: 'none', md: 'block' },
            mx: 6,
            borderColor: '#c5d7eb',
          }}
        />
        <LoginForm />
      </Box>
    </Box>
  );
}
