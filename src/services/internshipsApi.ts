import { supabase } from './supabase';
import { Domain, Internship, WorkMode } from '../types/internship';

export class ApiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function normalizeDomain(value: unknown): Domain {
  const raw = String(value ?? '').trim().toLowerCase();

  if (raw.includes('design') || raw.includes('ui') || raw.includes('ux')) {
    return 'Design';
  }

  if (raw.includes('data') || raw.includes('analytics') || raw.includes('ml')) {
    return 'Data';
  }

  if (raw.includes('sec') || raw.includes('cyber')) {
    return 'Security';
  }

  return 'Development';
}

function normalizeWorkMode(value: unknown): WorkMode {
  const raw = String(value ?? '').trim().toLowerCase();

  if (raw.includes('remote')) {
    return 'Remote';
  }

  if (raw.includes('on-site') || raw.includes('onsite') || raw.includes('office')) {
    return 'On-site';
  }

  return 'Hybrid';
}

function normalizeInternship(raw: Record<string, unknown>): Internship {
  return {
    id: String(raw.id),
    title: String(raw.title ?? 'Internship Role'),
    company: String(raw.company ?? 'Partner Company'),
    industry: String(raw.industry ?? 'Technology'),
    domain: normalizeDomain(raw.domain),
    workMode: normalizeWorkMode(raw.work_mode),
    location: String(raw.location ?? 'Location not specified'),
    duration: String(raw.duration ?? '12 Weeks'),
    term: String(raw.term ?? 'Not specified'),
    stipend: String(raw.stipend ?? 'Not specified'),
    postedLabel: String(raw.posted_label ?? 'Recently posted'),
    keywords: Array.isArray(raw.keywords) ? raw.keywords.map(String) : [],
    description: String(raw.description ?? ''),
    skills: Array.isArray(raw.skills) ? raw.skills.map(String) : [],
    responsibilities: Array.isArray(raw.responsibilities)
      ? raw.responsibilities.map(String)
      : [],
  };
}

export async function fetchInternships(
  signal?: AbortSignal
): Promise<Internship[]> {
  if (signal?.aborted) {
    throw new ApiError('Request cancelled.');
  }

  try {
    const { data, error } = await supabase
      .from('internships')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (signal?.aborted) {
      throw new ApiError('Request cancelled.');
    }

    if (error) {
      throw new ApiError(
        `Failed to load internships: ${error.message}`
      );
    }

    if (!data) {
      return [];
    }

    return data.map((record) =>
      normalizeInternship(record as Record<string, unknown>)
    );
  } catch (error) {
    console.log('INTERNSHIP API ERROR:', error);
    
    if (error instanceof ApiError) {
      throw error;
    }

    throw new ApiError(
      "We couldn't load internships from Supabase. Please check your connection."
    );
  }
}