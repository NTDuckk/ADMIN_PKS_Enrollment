import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

export default function CatalogFormDialog({ label, nameLabel, onCreate, onClose, onSaved }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (saving || !name.trim()) return;

    setSaving(true);
    setError('');
    try {
      await onCreate({ name: name.trim() });
      onSaved();
    } catch (saveError) {
      setError(saveError.message);
      setSaving(false);
    }
  }

  return (
    <Dialog
      open
      onClose={saving ? undefined : onClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby="catalog-form-title"
      slotProps={{ paper: { component: 'form', onSubmit: submit } }}
    >
      <DialogTitle id="catalog-form-title">Thêm {label}</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2} sx={{ pt: 0.5 }}>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField
            required
            autoFocus
            name="name"
            label={nameLabel}
            value={name}
            onChange={(event) => setName(event.target.value)}
            disabled={saving}
            slotProps={{ htmlInput: { maxLength: 255 } }}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button type="button" onClick={onClose} disabled={saving}>Hủy</Button>
        <Button type="submit" variant="contained" disabled={saving || !name.trim()}>
          {saving ? 'Đang lưu…' : `Lưu ${label}`}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
