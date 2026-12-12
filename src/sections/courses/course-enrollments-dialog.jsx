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
import useMediaQuery from '@mui/material/useMediaQuery';
import courseService from '../../services/courseService';
import { formatCourseDate } from './course-dates';
import { enrollmentStatuses } from './course-status';

function EnrollmentStatus({ value }) {
  const status = enrollmentStatuses[value];
  return <Chip size="small" color={status?.color} label={status?.label || 'Chưa có trạng thái'} />;
}

export default function CourseEnrollmentsDialog({ course, onClose }) {
  const compact = useMediaQuery((theme) => theme.breakpoints.down('md'));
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
    <Dialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="lg"
      aria-labelledby="course-enrollments-title"
      slotProps={{ paper: { sx: { m: { xs: 1, sm: 4 }, width: { xs: 'calc(100% - 16px)', sm: 'calc(100% - 64px)' } } } }}
    >
      <DialogTitle id="course-enrollments-title" sx={{ overflowWrap: 'anywhere', px: { xs: 2, sm: 3 } }}>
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
        {result?.enrollments?.length > 0 && compact && (
          <Box
            component="ul"
            role="list"
            aria-label="Học viên đã ghi danh"
            sx={{ m: 0, p: 0, listStyle: 'none', overflowWrap: 'anywhere', '& > li + li': { borderTop: 1, borderColor: 'divider' } }}
          >
            {result.enrollments.map((row) => (
              <Box component="li" key={row.id} sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
                  <Typography variant="subtitle2" fontWeight={700}>{row.name}</Typography>
                  <EnrollmentStatus value={row.status} />
                </Box>
                <Box
                  component="dl"
                  sx={{
                    m: 0, mt: 1.5, display: 'grid', gap: 1.5,
                    '& dt': { color: 'text.secondary' }, '& dd': { m: 0 },
                  }}
                >
                  <div>
                    <Typography component="dt" variant="caption">Email</Typography>
                    <Typography component="dd" variant="body2">{row.email}</Typography>
                  </div>
                  <div>
                    <Typography component="dt" variant="caption">Tên khóa học</Typography>
                    <Typography component="dd" variant="body2">{row.courseName}</Typography>
                  </div>
                  <div>
                    <Typography component="dt" variant="caption">Thời gian đăng ký</Typography>
                    <Typography component="dd" variant="body2">{formatCourseDate(row.enrolledAt)}</Typography>
                  </div>
                </Box>
              </Box>
            ))}
          </Box>
        )}
        {result?.enrollments?.length > 0 && !compact && (
          <TableContainer>
            <Table aria-label="Học viên đã ghi danh" size="small" sx={{ minWidth: 690, '& td, & th': { overflowWrap: 'anywhere' } }}>
              <TableHead>
                <TableRow>
                  {['Họ tên', 'Email', 'Tên khóa học', 'Thời gian đăng ký', 'Trạng thái'].map((label) => (
                    <TableCell key={label} sx={{ fontWeight: 700, bgcolor: 'background.default' }}>{label}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {result.enrollments.map((row) => (
                  <TableRow hover key={row.id}>
                    <TableCell component="th" scope="row">{row.name}</TableCell>
                    <TableCell>{row.email}</TableCell>
                    <TableCell>{row.courseName}</TableCell>
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatCourseDate(row.enrolledAt)}</TableCell>
                    <TableCell><EnrollmentStatus value={row.status} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </DialogContent>
      <DialogActions><Button onClick={onClose}>Đóng</Button></DialogActions>
    </Dialog>
  );
}
