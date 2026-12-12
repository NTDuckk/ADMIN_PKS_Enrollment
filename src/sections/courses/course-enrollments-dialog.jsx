import { useEffect, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import LinearProgress from '@mui/material/LinearProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import courseService from '../../services/courseService';
import { enrollmentStatuses } from './course-status';

const dateFormat = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'short', timeStyle: 'short', timeZone: 'UTC' });

export default function CourseEnrollmentsDialog({ course, onClose }) {
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    courseService.enrollments(course.id, controller.signal).then((data) => {
      if (!controller.signal.aborted) setResult(data);
    }).catch((error) => {
      if (!controller.signal.aborted) setResult({ error: error.message });
    });
    return () => controller.abort();
  }, [course.id, attempt]);

  function retry() {
    setResult(null);
    setAttempt((value) => value + 1);
  }

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="lg" aria-labelledby="course-enrollments-title">
      <DialogTitle id="course-enrollments-title">
        Danh sách ghi danh
        <Typography component="span" display="block" variant="body2" color="text.secondary">
          {result?.courseName || course.name}
        </Typography>
      </DialogTitle>
      <DialogContent dividers sx={{ p: 0 }}>
        {!result && <LinearProgress aria-label="Đang tải danh sách ghi danh" />}
        {result?.error && (
          <Alert severity="error" sx={{ m: 2 }} action={<Button color="inherit" onClick={retry}>Thử lại</Button>}>
            {result.error}
          </Alert>
        )}
        {result?.enrollments?.length === 0 && <Box sx={{ p: 3, color: 'text.secondary' }}>Chưa có học viên ghi danh.</Box>}
        {result?.enrollments?.length > 0 && (
          <TableContainer>
            <Table aria-label="Học viên đã ghi danh" size="small" sx={{ minWidth: 690 }}>
              <TableHead>
                <TableRow>
                  {['Họ tên', 'Email', 'Khóa học', 'Thời gian đăng ký', 'Trạng thái'].map((label) => (
                    <TableCell key={label} sx={{ fontWeight: 700, bgcolor: 'background.default' }}>{label}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {result.enrollments.map((row) => {
                  const status = enrollmentStatuses[row.status];
                  return (
                    <TableRow hover key={row.id}>
                      <TableCell component="th" scope="row">{row.name}</TableCell>
                      <TableCell>{row.email}</TableCell>
                      <TableCell>{row.courseName}</TableCell>
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.enrolledAt ? dateFormat.format(new Date(`${row.enrolledAt}Z`)) : '—'}</TableCell>
                      <TableCell><Chip size="small" color={status?.color} label={status?.label || 'Chưa có trạng thái'} /></TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </DialogContent>
      <DialogActions><Button onClick={onClose}>Đóng</Button></DialogActions>
    </Dialog>
  );
}
