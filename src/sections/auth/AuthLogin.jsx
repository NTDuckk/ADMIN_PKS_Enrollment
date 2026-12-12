import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlined from '@mui/icons-material/VisibilityOffOutlined';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { APP_DEFAULT_PATH } from '../../config';
import { useAuthNotice } from '../../contexts/auth-notice';
import authService from '../../services/authService';

const validators = {
  email(value) {
    const identifier = value.trim();
    if (!identifier) return 'Vui lòng nhập email hoặc tên đăng nhập.';
    if (identifier.length > 254) return 'Email hoặc tên đăng nhập tối đa 254 ký tự.';
  },
  password(value) {
    if (!value) return 'Vui lòng nhập mật khẩu.';
    if (value.length > 128) return 'Mật khẩu tối đa 128 ký tự.';
  },
};

export default function AuthLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const notify = useAuthNotice();

  function validateField({ target: { name, value } }) {
    setErrors((current) => ({ ...current, [name]: validators[name](value) }));
  }

  async function handleLogin(event) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') ?? '').trim();
    const password = String(form.get('password') ?? '');
    const fieldErrors = { email: validators.email(email), password: validators.password(password) };
    setStatus('');
    setErrors(fieldErrors);
    if (fieldErrors.email || fieldErrors.password) return;

    setIsSubmitting(true);
    try {
      await authService.login({ email, password });
      notify({ severity: 'success', message: 'Đăng nhập thành công.' });
      navigate(APP_DEFAULT_PATH, { replace: true });
    } catch (error) {
      setStatus(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h5" component="h1" fontWeight={700} align="center">
        Đăng nhập quản trị
      </Typography>
      <Stack component="form" noValidate onSubmit={handleLogin} aria-busy={isSubmitting} spacing={2.5}>
        <TextField
          id="admin-email"
          name="email"
          label="Email hoặc tên đăng nhập"
          autoComplete="username"
          disabled={isSubmitting}
          required
          onBlur={validateField}
          onChange={errors.email ? validateField : undefined}
          error={Boolean(errors.email)}
          helperText={errors.email}
        />
        <TextField
          id="admin-password"
          name="password"
          label="Mật khẩu"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          disabled={isSubmitting}
          required
          onBlur={validateField}
          onChange={errors.password ? validateField : undefined}
          error={Boolean(errors.password)}
          helperText={errors.password}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    type="button"
                    disabled={isSubmitting}
                    aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    onClick={() => setShowPassword((visible) => !visible)}
                    onMouseDown={(event) => event.preventDefault()}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOffOutlined /> : <VisibilityOutlined />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
        {status && <Alert severity="error">{status}</Alert>}
        <Button type="submit" variant="contained" size="large" disableElevation disabled={isSubmitting}>
          {isSubmitting ? 'Đang đăng nhập…' : 'Đăng nhập'}
        </Button>
      </Stack>
    </Stack>
  );
}
