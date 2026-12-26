import { useState } from 'react';
import { blankActivity, categories, validateActivity } from '../lib/activities';
import Button from './Button';
import Field from './Field';
import Flash from './Flash';
import NotePreview from './NotePreview';

export default function ActivityForm({ initialActivity, onSave, cancelTo }) {
  const [draft, setDraft] = useState(() => initialActivity ?? { ...blankActivity });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  function change(event) {
    const { name, value } = event.target;
    setDraft((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: undefined }));
  }

  async function submit(event) {
    event.preventDefault();
    if (saving) return;
    const form = event.currentTarget;
    const validation = validateActivity(draft);
    setErrors(validation);
    setSaveError('');
    const firstError = Object.keys(validation)[0];
    if (firstError) {
      form.elements.namedItem(firstError)?.focus();
      return;
    }
    setSaving(true);
    try {
      await onSave(draft);
    } catch {
      setSaveError('활동을 저장하지 못했어요. 연결을 확인하고 다시 시도해 주세요.');
    } finally {
      setSaving(false);
    }
  }

  function fieldProps(name) {
    return { name, value: draft[name], error: errors[name], onChange: change };
  }

  return (
    <div className="editor-grid">
      <form className="panel activity-form" onSubmit={submit} noValidate aria-busy={saving}>
        <Flash message={saveError} error />
        <fieldset disabled={saving}>
          <Field {...fieldProps('title')} label="활동 이름" maxLength={80} required
            placeholder="예: 보자기로 공 전달하기" />
          <div className="form-row">
            <Field {...fieldProps('category')} label="과목" as="select" required>
              <option value="">과목 선택</option>
              {categories.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </Field>
            <Field {...fieldProps('duration_minutes')} label="활동 시간 (분)" type="number"
              min={5} max={180} step={1} inputMode="numeric" placeholder="예: 30" required />
          </div>
          <Field {...fieldProps('materials')} label="준비물" maxLength={200}
            placeholder="예: 보자기 4장, 볼풀공" />
          <Field {...fieldProps('description')} label="진행 방법" as="textarea" rows={6} maxLength={2000}
            placeholder="어떻게 시작하고, 어떤 순서로 진행하는지 적어보세요." required />
          <div className="form-actions">
            <Button type="submit" disabled={saving}>{saving ? '저장 중…' : '활동 저장'}</Button>
            {!saving && <Button to={cancelTo} variant="secondary">취소</Button>}
          </div>
        </fieldset>
      </form>
      <NotePreview draft={draft} />
    </div>
  );
}
