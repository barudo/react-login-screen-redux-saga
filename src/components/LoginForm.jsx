import { useState } from 'react';
import { useDispatch } from 'react-redux';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { loginRequest } from '../store/actions.js';

const initialValues = {
  email: '',
  senha: '',
};

export default function LoginForm() {
  const dispatch = useDispatch();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((currentErrors) => ({
        ...currentErrors,
        [name]: '',
      }));
    }
  };

  const validate = () => {
    const validationErrors = {};

    if (!values.email.trim()) {
      validationErrors.email = 'Informe o e-mail.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      validationErrors.email = 'Informe um e-mail válido.';
    }

    if (!values.senha) {
      validationErrors.senha = 'Informe a senha.';
    }

    return validationErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      dispatch(loginRequest(values));
    }
  };

  return (
    <Box
      component="form"
      noValidate
      onSubmit={handleSubmit}
      sx={{
        width: '100%',
        maxWidth: { xs: 430, md: 395 },
        mx: { xs: 'auto', md: 0 },
      }}
    >
      <Typography
        component="h1"
        sx={{
          mb: 4,
          color: 'text.primary',
          fontSize: { xs: 24, sm: 28 },
          fontWeight: 700,
          textAlign: 'center',
        }}
      >
        Faça seu login
      </Typography>

      <TextField
        fullWidth
        id="email"
        name="email"
        type="email"
        label="E-mail"
        value={values.email}
        error={Boolean(errors.email)}
        helperText={errors.email || ' '}
        onChange={handleChange}
        variant="filled"
        InputProps={{ disableUnderline: false }}
        sx={fieldStyles}
      />

      <TextField
        fullWidth
        id="senha"
        name="senha"
        type={showPassword ? 'text' : 'password'}
        label="Senha"
        value={values.senha}
        error={Boolean(errors.senha)}
        helperText={errors.senha || ' '}
        onChange={handleChange}
        variant="filled"
        InputProps={{
          disableUnderline: false,
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                onClick={() => setShowPassword((currentValue) => !currentValue)}
                edge="end"
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={fieldStyles}
      />

      <Button
        fullWidth
        type="submit"
        variant="outlined"
        size="large"
        sx={{
          mt: 2.5,
          height: 50,
          color: 'primary.dark',
          borderColor: 'primary.main',
          borderWidth: 2,
          fontSize: 18,
          '&:hover': {
            borderWidth: 2,
            borderColor: 'primary.dark',
            bgcolor: 'rgba(66, 184, 168, 0.08)',
          },
        }}
      >
        ENTRAR
      </Button>
    </Box>
  );
}

const fieldStyles = {
  mb: 1,
  '& .MuiFilledInput-root': {
    minHeight: 68,
    bgcolor: '#eeeeee',
    borderRadius: '4px 4px 0 0',
    '&:hover': {
      bgcolor: '#eeeeee',
    },
    '&.Mui-focused': {
      bgcolor: '#eeeeee',
    },
    '&:before': {
      borderBottomColor: '#9e9e9e',
      borderBottomWidth: 2,
    },
    '&:after': {
      borderBottomColor: '#42b8a8',
    },
  },
  '& .MuiInputLabel-root': {
    color: '#9a9a9a',
    fontWeight: 700,
  },
  '& .MuiFormHelperText-root': {
    minHeight: 20,
    mx: 0,
  },
};
