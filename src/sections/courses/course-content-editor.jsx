import { CKEditor } from '@ckeditor/ckeditor5-react';
import { Bold, ClassicEditor, Essentials, Italic, List, Paragraph } from 'ckeditor5';
import vietnamese from 'ckeditor5/translations/vi.js';
import 'ckeditor5/ckeditor5.css';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const config = {
  licenseKey: import.meta.env.VITE_CKEDITOR_LICENSE_KEY || 'GPL',
  plugins: [Essentials, Paragraph, Bold, Italic, List],
  toolbar: ['undo', 'redo', '|', 'bold', 'italic', '|', 'bulletedList'],
  language: 'vi',
  translations: [vietnamese],
  root: { label: 'Nội dung khóa học' },
};

export default function CourseContentEditor({ value, onChange, disabled }) {
  return (
    <Box sx={{ '& .ck-editor__editable': { minHeight: 150, overflowWrap: 'anywhere' } }}>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.75 }}>Nội dung khóa học</Typography>
      <CKEditor
        editor={ClassicEditor}
        config={config}
        data={value}
        disabled={disabled}
        onChange={(_event, editor) => onChange(editor.getData())}
      />
    </Box>
  );
}
