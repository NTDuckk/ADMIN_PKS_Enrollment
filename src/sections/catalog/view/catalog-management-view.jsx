import { useEffect, useState } from 'react';
import Add from '@mui/icons-material/Add';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import LinearProgress from '@mui/material/LinearProgress';
import Paper from '@mui/material/Paper';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import CatalogFormDialog from '../catalog-form-dialog';

export default function CatalogManagementView({ label, nameLabel, service }) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  const [refresh, setRefresh] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    service.list(controller.signal).then((rows) => {
      if (!controller.signal.aborted) setItems(rows);
    }).catch((loadError) => {
      if (!controller.signal.aborted) setError(loadError.message);
    });
    return () => controller.abort();
  }, [service, refresh]);

  function reload() {
    setError('');
    setItems(null);
    setRefresh((count) => count + 1);
  }

  function handleSaved() {
    setShowForm(false);
    setNotice(`Đã thêm ${label}.`);
    reload();
  }

  return (
    <Stack spacing={2.5} sx={{ p: { xs: 2, md: 3, xl: 4 }, maxWidth: 1640, mx: 'auto' }}>
      <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" flexWrap="wrap" useFlexGap>
        <Typography component="h1" variant="h4" fontWeight={700}>Quản lý {label}</Typography>
        <Button variant="contained" startIcon={<Add />} disabled={!items && !error} onClick={() => setShowForm(true)}>Thêm {label}</Button>
      </Stack>

      {!items && !error && <LinearProgress aria-label={`Đang tải danh sách ${label}`} />}
      {error && (
        <Alert severity="error" action={<Button color="inherit" onClick={reload}>Thử lại</Button>}>
          {error}
        </Alert>
      )}
      {items?.length === 0 && (
        <Paper variant="outlined" sx={{ py: 5, px: 2, textAlign: 'center', color: 'text.secondary', borderRadius: 2 }}>
          Chưa có {label}.
        </Paper>
      )}
      {items?.length > 0 && (
        <TableContainer component={Paper} variant="outlined">
          <Table
            aria-label={`Danh sách ${label}`}
            sx={{ '& td, & th': { overflowWrap: 'anywhere', px: { xs: 1.5, sm: 2 } } }}
          >
            <TableHead>
              <TableRow>
                <TableCell>Mã {label}</TableCell>
                <TableCell>{nameLabel}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map(({ id, name }) => (
                <TableRow key={id}>
                  <TableCell component="th" scope="row">{id}</TableCell>
                  <TableCell>{name}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {showForm && (
        <CatalogFormDialog
          label={label}
          nameLabel={nameLabel}
          onCreate={service.create}
          onClose={() => setShowForm(false)}
          onSaved={handleSaved}
        />
      )}
      <Snackbar open={Boolean(notice)} autoHideDuration={5000} onClose={() => setNotice('')}>
        <Alert severity="success" onClose={() => setNotice('')}>{notice}</Alert>
      </Snackbar>
    </Stack>
  );
}
