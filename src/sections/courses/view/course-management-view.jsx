import { useEffect, useState } from 'react';
import Add from '@mui/icons-material/Add';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Collapse from '@mui/material/Collapse';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import InputAdornment from '@mui/material/InputAdornment';
import LinearProgress from '@mui/material/LinearProgress';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import courseService from '../../../services/courseService';
import CourseCard from '../course-card';
import { courseTimestamp } from '../course-dates';
import CourseEnrollmentsDialog from '../course-enrollments-dialog';
import CourseForm from '../course-form';

export default function CourseManagementView() {
  const [search, setSearch] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [catalog, setCatalog] = useState({ courses: [], loading: true });
  const [options, setOptions] = useState(null);
  const [optionsError, setOptionsError] = useState('');
  const [optionsAttempt, setOptionsAttempt] = useState(0);
  const [refresh, setRefresh] = useState(0);
  const [form, setForm] = useState(null);
  const [dialog, setDialog] = useState(null);
  const [busy, setBusy] = useState(false);
  const [savingForm, setSavingForm] = useState(false);
  const [notice, setNotice] = useState(null);
  const subjects = options?.subjects ?? [];
  const teachers = options?.teachers ?? [];
  const hasOptions = subjects.length > 0 && teachers.length > 0;
  const optionsLoading = !options && !optionsError;
  const actionsDisabled = busy || savingForm;
  const courseActionsDisabled = actionsDisabled || catalog.loading;
  const adding = form?.courseId === null;

  useEffect(() => {
    const controller = new AbortController();
    courseService.options(controller.signal).then((data) => {
      if (!controller.signal.aborted) setOptions(data);
    }).catch((error) => {
      if (!controller.signal.aborted) setOptionsError(error.message);
    });
    return () => controller.abort();
  }, [optionsAttempt]);

  useEffect(() => {
    const controller = new AbortController();
    setCatalog((previous) => ({ ...previous, loading: true, error: '' }));
    const timer = setTimeout(() => {
      courseService.list({ search, subjectId }, controller.signal).then((data) => {
        if (!controller.signal.aborted) setCatalog({ courses: data.courses, loading: false });
      }).catch((error) => {
        if (!controller.signal.aborted) setCatalog({ courses: [], loading: false, error: error.message });
      });
    }, 200);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, subjectId, refresh]);

  useEffect(() => {
    const now = Date.now();
    let next = Infinity;
    for (const course of catalog.courses) {
      const boundary = course.status === 'upcoming' ? courseTimestamp(course.startEnrollDate)
        : course.status === 'open' ? courseTimestamp(course.closeEnrollDate) + 1000 : Infinity;
      if (boundary > now && boundary < next) next = boundary;
    }
    if (!Number.isFinite(next)) return undefined;
    const timer = setTimeout(() => setRefresh((value) => value + 1), Math.min(next - now, 2_147_483_647));
    return () => clearTimeout(timer);
  }, [catalog.courses]);

  function reloadCourses() {
    setRefresh((value) => value + 1);
  }

  function notifyUpdated(message) {
    setNotice({ severity: 'success', message });
    reloadCourses();
  }

  function toggleForm(courseId) {
    setForm((current) => current?.courseId === courseId ? null : { courseId });
  }

  function closeForm(openedForm) {
    setForm((current) => current === openedForm ? null : current);
  }

  function handleFormSaved(message, openedForm) {
    closeForm(openedForm);
    if (openedForm?.courseId === null) {
      setSearch('');
      setSubjectId('');
    }
    notifyUpdated(message);
  }

  async function toggleHidden(course) {
    if (actionsDisabled) return;
    setBusy(true);
    try {
      await courseService.setHidden(course.id, !course.hidden);
      notifyUpdated(course.hidden ? 'Đã hiện khóa học.' : 'Đã ẩn khóa học.');
    } catch (error) {
      setNotice({ severity: 'error', message: error.message });
    } finally {
      setBusy(false);
    }
  }

  async function confirmDelete() {
    if (actionsDisabled) return;
    setBusy(true);
    try {
      await courseService.remove(dialog.course.id);
      setForm((current) => current?.courseId === dialog.course.id ? null : current);
      setDialog(null);
      notifyUpdated('Đã xóa khóa học.');
    } catch (error) {
      setDialog((previous) => ({ ...previous, error: error.message }));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Stack spacing={2.5} sx={{ p: { xs: 2, md: 3, xl: 4 }, maxWidth: 1640, mx: 'auto' }}>
      <Typography component="h1" variant="h4" fontWeight={700}>Quản lý khóa học</Typography>

      <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField
            fullWidth
            size="small"
            label="Tìm theo tên khóa học"
            value={search}
            disabled={actionsDisabled}
            onChange={(event) => setSearch(event.target.value)}
            slotProps={{
              htmlInput: { maxLength: 255 },
              input: { startAdornment: <InputAdornment position="start"><SearchOutlined fontSize="small" /></InputAdornment> },
            }}
          />
          <TextField
            select
            size="small"
            label="Môn học"
            value={subjectId}
            disabled={actionsDisabled || optionsLoading}
            onChange={(event) => setSubjectId(event.target.value)}
            slotProps={{ inputLabel: { shrink: true }, select: { displayEmpty: true } }}
            sx={{ flexShrink: 0, width: { xs: '100%', sm: 250 } }}
          >
            <MenuItem value="">Tất cả môn học</MenuItem>
            {subjects.map((subject) => (
              <MenuItem key={subject.id} value={subject.id} sx={{ whiteSpace: 'normal', overflowWrap: 'anywhere' }}>
                {subject.name}
              </MenuItem>
            ))}
          </TextField>
        </Stack>
      </Paper>

      <Button variant="contained" startIcon={<Add />} disabled={!hasOptions || courseActionsDisabled} aria-expanded={adding}
        aria-controls={adding ? 'new-course-form' : undefined} onClick={() => toggleForm(null)}
        sx={{ alignSelf: 'flex-end' }}>
        Thêm khóa học
      </Button>

      <Collapse in={adding} mountOnEnter unmountOnExit>
        <Paper id="new-course-form" variant="outlined" sx={{ p: { xs: 2, md: 2.5 }, borderRadius: 2 }}>
          <CourseForm options={options ?? { subjects, teachers }} saving={savingForm} disabled={busy}
            onSavingChange={setSavingForm}
            onClose={() => closeForm(form)}
            onSaved={(message) => handleFormSaved(message, form)} />
        </Paper>
      </Collapse>

      {optionsError && (
        <Alert
          severity="error"
          action={<Button color="inherit" onClick={() => { setOptionsError(''); setOptionsAttempt((value) => value + 1); }}>Thử lại</Button>}
        >
          {optionsError}
        </Alert>
      )}
      {options && !hasOptions && (
        <Alert severity="info">Cần có môn học và giảng viên đang hoạt động để thêm khóa học.</Alert>
      )}
      {(catalog.loading || optionsLoading) && (
        <LinearProgress aria-label={optionsLoading ? 'Đang tải môn học và giảng viên' : 'Đang tải danh sách khóa học'} />
      )}
      {catalog.error && (
        <Alert severity="error" action={<Button color="inherit" onClick={reloadCourses}>Thử lại</Button>}>
          {catalog.error}
        </Alert>
      )}
      {!catalog.loading && !catalog.error && catalog.courses.length === 0 && (
        <Paper variant="outlined" sx={{ py: 5, px: 2, textAlign: 'center', color: 'text.secondary', borderRadius: 2 }}>
          {search.trim() || subjectId ? 'Không có khóa học phù hợp.' : 'Chưa có khóa học.'}
        </Paper>
      )}
      <Stack spacing={1.5}>
        {catalog.courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            expanded={form?.courseId === course.id}
            busy={courseActionsDisabled}
            onEdit={toggleForm}
            onEnrollments={(selected) => setDialog({ type: 'enrollments', course: selected })}
            onDelete={(selected) => setDialog({ type: 'delete', course: selected })}
          >
            <Stack spacing={2}>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button type="button" size="small" disabled={courseActionsDisabled} onClick={() => toggleHidden(course)}>
                  {busy ? 'Đang cập nhật…' : course.hidden ? 'Hiện khóa học' : 'Ẩn khóa học'}
                </Button>
              </Box>
              <CourseForm course={course} options={options ?? { subjects, teachers }}
                saving={savingForm} disabled={busy} onSavingChange={setSavingForm}
                onClose={() => closeForm(form)} onSaved={(message) => handleFormSaved(message, form)} />
            </Stack>
          </CourseCard>
        ))}
      </Stack>

      {dialog?.type === 'enrollments' && <CourseEnrollmentsDialog course={dialog.course} onClose={() => setDialog(null)} />}
      {dialog?.type === 'delete' && (
        <Dialog open onClose={busy ? undefined : () => setDialog(null)} aria-labelledby="delete-course-title">
          <DialogTitle id="delete-course-title">Xóa khóa học</DialogTitle>
          <DialogContent>
            <DialogContentText sx={{ overflowWrap: 'anywhere' }}>
              Khóa học “{dialog.course.name}” sẽ bị đưa ra khỏi danh sách. Dữ liệu ghi danh được lưu lại.
            </DialogContentText>
            {dialog.error && <Alert severity="error" sx={{ mt: 2 }}>{dialog.error}</Alert>}
          </DialogContent>
          <DialogActions>
            <Button disabled={busy} onClick={() => setDialog(null)}>Hủy</Button>
            <Button color="error" variant="contained" disabled={busy} onClick={confirmDelete}>
              {busy ? 'Đang xóa…' : 'Xóa khóa học'}
            </Button>
          </DialogActions>
        </Dialog>
      )}
      <Snackbar open={Boolean(notice)} autoHideDuration={5000} onClose={() => setNotice(null)}>
        {notice && <Alert severity={notice.severity} onClose={() => setNotice(null)}>{notice.message}</Alert>}
      </Snackbar>
    </Stack>
  );
}
