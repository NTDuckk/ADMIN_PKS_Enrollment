import { lazy, Suspense, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import LinearProgress from '@mui/material/LinearProgress';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import courseService from '../../services/courseService';
import { formatCourseDate } from './course-dates';

const CourseContentEditor = lazy(() => import('./course-content-editor'));
const optionStyle = { whiteSpace: 'normal', overflowWrap: 'anywhere' };
const dateFields = [
  { name: 'startDate', label: 'Ngày bắt đầu khóa học' },
  { name: 'closeDate', label: 'Ngày kết thúc khóa học', after: 'startDate' },
  { name: 'startEnrollDate', label: 'Ngày mở đăng ký' },
  { name: 'closeEnrollDate', label: 'Ngày đóng đăng ký', after: 'startEnrollDate' },
];

export default function CourseForm({ course, options, saving, disabled, onSavingChange, onClose, onSaved }) {
  const [values, setValues] = useState({
    name: course?.name ?? '',
    subjectId: course?.subjectId ?? '',
    teacherId: course?.teacherId ?? '',
    price: course?.price ?? '',
    capacity: course?.capacity ?? '',
    ...Object.fromEntries(dateFields.map(({ name }) => [name, course?.[name]?.replace(/\+07:00$/, '') ?? ''])),
    description: course?.description ?? '',
    content: course?.content ?? '',
  });
  const [error, setError] = useState('');
  const { subjects, teachers } = options;
  const hasSubject = subjects.some(({ id }) => id === values.subjectId);
  const hasTeacher = teachers.some(({ id }) => id === values.teacherId);
  const minimumCapacity = course?.registeredCount ?? 0;
  const locked = saving || disabled;

  function changeField(name, value) {
    setValues((previous) => ({ ...previous, [name]: value }));
  }

  function field(name) {
    return { name, value: values[name], onChange: (event) => changeField(name, event.target.value) };
  }

  async function submit(event) {
    event.preventDefault();
    if (locked || !hasSubject || !hasTeacher) return;
    onSavingChange(true);
    setError('');
    const data = { ...values, price: Number(values.price), capacity: Number(values.capacity) };
    try {
      if (course) await courseService.update(course.id, data);
      else await courseService.create(data);
      onSaved(course ? 'Đã cập nhật khóa học.' : 'Đã thêm khóa học.');
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      onSavingChange(false);
    }
  }

  return (
    <Stack component="form" aria-label={course ? 'Sửa khóa học' : 'Thêm khóa học'} aria-busy={saving} spacing={2} onSubmit={submit}>
      {error && <Alert severity="error">{error}</Alert>}
      <Box component="fieldset" disabled={locked} sx={{
        display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
        gap: 2, border: 0, p: 0, m: 0, minWidth: 0,
      }}>
        <TextField required label="Tên khóa học" {...field('name')}
          slotProps={{ htmlInput: { maxLength: 255 } }} sx={{ gridColumn: '1 / -1' }} />
        <TextField required select label="Môn học" disabled={locked} {...field('subjectId')}>
          {values.subjectId && !hasSubject && (
            <MenuItem value={values.subjectId} disabled sx={optionStyle}>{course?.subjectName} đã bị xóa</MenuItem>
          )}
          {subjects.map(({ id, name }) => <MenuItem key={id} value={id} sx={optionStyle}>{name}</MenuItem>)}
        </TextField>
        <TextField required select label="Giảng viên" disabled={locked} {...field('teacherId')}>
          {values.teacherId && !hasTeacher && (
            <MenuItem value={values.teacherId} disabled sx={optionStyle}>{course?.teacherName} đã bị xóa</MenuItem>
          )}
          {teachers.map(({ id, name }) => <MenuItem key={id} value={id} sx={optionStyle}>{name}</MenuItem>)}
        </TextField>
        <TextField required type="number" label="Học phí (đồng)" {...field('price')}
          slotProps={{ htmlInput: { min: 0, step: 'any' } }} />
        <TextField required type="number" label="Sĩ số tối đa" {...field('capacity')}
          helperText={minimumCapacity > 0 ? `${minimumCapacity} học viên đã ghi danh` : undefined}
          slotProps={{ htmlInput: { min: minimumCapacity, step: 1 } }} />
        {dateFields.map(({ name, label, after }) => (
          <TextField key={name} required type="datetime-local" label={label} {...field(name)}
            helperText={values[name] ? formatCourseDate(values[name]) : 'YYYY-MM-DD HH:mm (UTC+7)'}
            slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: values[after] || undefined, step: 1 } }} />
        ))}
        <TextField multiline minRows={2} label="Mô tả ngắn" {...field('description')} sx={{ gridColumn: '1 / -1' }} />
        <Box sx={{ gridColumn: '1 / -1', minWidth: 0 }}>
          <Suspense fallback={<LinearProgress aria-label="Đang tải trình soạn thảo" />}>
            <CourseContentEditor value={values.content} onChange={(value) => changeField('content', value)} disabled={locked} />
          </Suspense>
        </Box>
      </Box>
      <Stack direction="row" spacing={1.5} justifyContent="flex-end">
        <Button type="button" onClick={onClose} disabled={locked}>Hủy</Button>
        <Button type="submit" variant="contained" disabled={locked || !hasSubject || !hasTeacher}>
          {saving ? 'Đang lưu…' : 'Lưu khóa học'}
        </Button>
      </Stack>
    </Stack>
  );
}
