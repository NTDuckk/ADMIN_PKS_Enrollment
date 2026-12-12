import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Collapse from '@mui/material/Collapse';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { formatCourseDate } from './course-dates';
import { courseStatuses } from './course-status';

const number = new Intl.NumberFormat('vi-VN');
const statusColors = { upcoming: 'info', open: 'success', closed: 'default' };

export default function CourseCard({ course, expanded, onEdit, onEnrollments, onDelete, busy, children }) {
  const formId = `course-form-${course.id}`;

  return (
    <Card component="article" variant="outlined" sx={{ borderRadius: 2 }}>
      <Box sx={{
        display: 'grid', alignItems: 'center', gap: { xs: 1.5, lg: 2 }, p: { xs: 2, md: 2.5 },
        gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', lg: 'minmax(0, 1.8fr) repeat(3, minmax(0, 1fr)) auto auto auto' },
      }}>
        <Typography component="h2" variant="subtitle1" fontWeight={700}
          sx={{ overflowWrap: 'anywhere', gridColumn: { xs: '1 / -1', lg: 'auto' } }}>
          {course.name}
        </Typography>
        <Box>
          <Typography component="div" variant="caption" color="text.secondary">Ngày mở đăng ký</Typography>
          <Typography variant="body2">{formatCourseDate(course.startEnrollDate)}</Typography>
        </Box>
        <Box>
          <Typography component="div" variant="caption" color="text.secondary">Ngày đóng đăng ký</Typography>
          <Typography variant="body2">{formatCourseDate(course.closeEnrollDate)}</Typography>
        </Box>
        <Box>
          <Typography component="div" variant="caption" color="text.secondary">Đã đăng ký / Tối đa</Typography>
          <Typography variant="body2" sx={{ whiteSpace: 'nowrap' }}>
            {number.format(course.registeredCount)} / {number.format(course.capacity)}
          </Typography>
        </Box>
        <Button type="button" size="small" disabled={busy} onClick={() => onEnrollments(course)}
          aria-label={`Danh sách ghi danh của ${course.name}`} sx={{ justifySelf: 'start', whiteSpace: 'nowrap' }}>
          Danh sách
        </Button>
        <Chip size="small" label={courseStatuses[course.status]} color={statusColors[course.status]}
          variant="outlined" sx={{ justifySelf: 'start' }} />
        <Stack direction="row" spacing={1} sx={{ gridColumn: { xs: '1 / -1', lg: 'auto' }, justifyContent: 'flex-end' }}>
          <Button type="button" size="small" variant="outlined" disabled={busy}
            aria-expanded={expanded} aria-controls={expanded ? formId : undefined}
            onClick={() => onEdit(course.id)}>
            {expanded ? 'Thu gọn' : 'Sửa'}
          </Button>
          <Button type="button" size="small" color="error" disabled={busy} onClick={() => onDelete(course)}>
            Xóa
          </Button>
        </Stack>
      </Box>
      <Collapse in={expanded} mountOnEnter unmountOnExit>
        <Box id={formId} sx={{ p: { xs: 2, md: 2.5 }, borderTop: 1, borderColor: 'divider' }}>
          {children}
        </Box>
      </Collapse>
    </Card>
  );
}
