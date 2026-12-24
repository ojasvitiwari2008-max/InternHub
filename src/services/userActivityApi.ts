import { supabase } from './supabase';
import { AppliedRecord } from '../types/internship';

// Fetch saved internships
export async function fetchSavedInternships(
  userId: string
): Promise<string[]> {
  const { data, error } = await supabase
    .from('saved_internships')
    .select('internship_id')
    .eq('user_id', userId);

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).map((item) => item.internship_id);
}

// Save an internship
export async function saveInternship(
  userId: string,
  internshipId: string
): Promise<void> {
  const { error } = await supabase
    .from('saved_internships')
    .upsert(
      {
        user_id: userId,
        internship_id: internshipId,
      },
      {
        onConflict: 'user_id,internship_id',
        ignoreDuplicates: true,
      }
    );

  if (error) {
    throw new Error(error.message);
  }
}

// Remove a saved internship
export async function removeSavedInternship(
  userId: string,
  internshipId: string
): Promise<void> {
  const { error } = await supabase
    .from('saved_internships')
    .delete()
    .eq('user_id', userId)
    .eq('internship_id', internshipId);

  if (error) {
    throw new Error(error.message);
  }
}

// Fetch applications
export async function fetchApplications(
  userId: string
): Promise<AppliedRecord[]> {
  const { data, error } = await supabase
    .from('applications')
    .select('internship_id, submitted_at, status')
    .eq('user_id', userId);

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).map((item) => ({
    internshipId: item.internship_id,
    submittedAt: item.submitted_at,
    status: item.status,
  })) as AppliedRecord[];
}

// Submit an application
export async function saveApplication(
  userId: string,
  record: AppliedRecord
): Promise<void> {
  const { error } = await supabase
    .from('applications')
    .upsert(
      {
        user_id: userId,
        internship_id: record.internshipId,
        submitted_at: record.submittedAt,
        status: record.status,
      },
      {
        onConflict: 'user_id,internship_id',
      }
    );

  if (error) {
    throw new Error(error.message);
  }
}

// Withdraw an application
export async function removeApplication(
  userId: string,
  internshipId: string
): Promise<void> {
  const { error } = await supabase
    .from('applications')
    .delete()
    .eq('user_id', userId)
    .eq('internship_id', internshipId);

  if (error) {
    throw new Error(error.message);
  }
}