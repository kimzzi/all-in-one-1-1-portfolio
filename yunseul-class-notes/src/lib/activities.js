import { supabase } from './supabase';

export const categories = [
  { value: 'physical', label: '신체레크레이션', color: 'sage' },
  { value: 'music', label: '실버음악', color: 'amber' },
  { value: 'art', label: '시니어미술', color: 'rose' },
  { value: 'cognitive', label: '인지교구', color: 'blue' },
  { value: 'tradition', label: '전래문화', color: 'purple' },
];

export const blankActivity = {
  title: '',
  category: '',
  duration_minutes: '',
  materials: '',
  description: '',
};

const activityFields = 'id,title,category,duration_minutes,materials,description,created_at';
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function getCategory(value) {
  return categories.find((category) => category.value === value);
}

export function validateActivity(draft) {
  const errors = {};
  const title = draft.title.trim();
  const duration = Number(draft.duration_minutes);
  const description = draft.description.trim();

  if (title.length < 2 || title.length > 80) errors.title = '활동 이름을 2~80자로 입력해 주세요.';
  if (!getCategory(draft.category)) errors.category = '과목을 선택해 주세요.';
  if (!Number.isInteger(duration) || duration < 5 || duration > 180) {
    errors.duration_minutes = '활동 시간을 5~180분 사이의 정수로 입력해 주세요.';
  }
  if (draft.materials.trim().length > 200) errors.materials = '준비물을 200자 이내로 입력해 주세요.';
  if (description.length < 5 || description.length > 2000) {
    errors.description = '진행 방법을 5~2,000자로 입력해 주세요.';
  }
  return errors;
}

export function activityPayload(draft) {
  return {
    title: draft.title.trim(),
    category: draft.category,
    duration_minutes: Number(draft.duration_minutes),
    materials: draft.materials.trim(),
    description: draft.description.trim(),
  };
}

export async function fetchActivities(signal) {
  const { data, error } = await supabase.from('activities').select(activityFields)
    .order('created_at', { ascending: false }).abortSignal(signal);
  if (error) throw error;
  return data;
}

export async function fetchActivity(id, signal) {
  if (!uuid.test(id)) return null;
  const { data, error } = await supabase.from('activities').select(activityFields)
    .eq('id', id).abortSignal(signal).maybeSingle();
  if (error) throw error;
  return data;
}

export async function saveActivity(draft, id) {
  const payload = activityPayload(draft);
  const table = supabase.from('activities');
  const request = id ? table.update(payload).eq('id', id) : table.insert(payload);
  const { data, error } = await request.select('id').single();
  if (error) throw error;
  return data.id;
}

export async function deleteActivity(id) {
  const { error } = await supabase.from('activities').delete().eq('id', id).select('id').single();
  if (error) throw error;
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('ko-KR', { dateStyle: 'medium', timeZone: 'Asia/Seoul' })
    .format(new Date(date));
}
