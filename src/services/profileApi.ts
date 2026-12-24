import { supabase } from './supabase';
import { Domain, UserProfile } from '../types/internship';

export async function fetchUserProfile(
  userId: string
): Promise<UserProfile | null> {
  console.log('FETCH PROFILE STARTED:', userId);

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    console.error('FETCH PROFILE ERROR:', error);
    throw new Error(error.message);
  }

  console.log('FETCH PROFILE RESULT:', data);

  if (!data) return null;

  return {
    fullName: data.full_name ?? '',
    email: data.email ?? '',
    university: data.university ?? '',
    graduationYear: data.graduation_year ?? '',
    portfolioUrl: data.portfolio_url ?? '',
    preferredDomains: (data.preferred_domains ?? []) as Domain[],
  };
}

export async function saveUserProfile(
  userId: string,
  profile: UserProfile
): Promise<void> {
  console.log('SAVE PROFILE STARTED:', userId);
  console.log('PROFILE DATA:', profile);

  const { data, error } = await supabase
    .from('profiles')
    .upsert(
      {
        id: userId,
        full_name: profile.fullName,
        email: profile.email,
        university: profile.university,
        graduation_year: profile.graduationYear,
        portfolio_url: profile.portfolioUrl,
        preferred_domains: profile.preferredDomains,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    )
    .select();

  if (error) {
    console.error('SAVE PROFILE ERROR:', error);
    throw new Error(error.message);
  }

  console.log('SAVE PROFILE SUCCESS:', data);
}