import { supabase } from '@/lib/supabase';
import type { FeedbackReportType } from '@/types/database';

export type CreateFeedbackInput = {
  report_type: FeedbackReportType;
  related_entity_type?: 'route' | 'schedule' | 'taxi_stand' | 'region' | 'other';
  related_entity_id?: string;
  message: string;
  contact_info?: string;
};

export async function createFeedback(input: CreateFeedbackInput) {
  const { error } = await supabase.from('feedback_reports').insert(input);
  if (error) throw error;
}
