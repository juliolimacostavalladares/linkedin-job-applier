import { logger } from '../../utils/logger';
import { writeFileSync } from 'fs';
import { getHeaders, handleResponseError } from '../http/linkedinHttpClient';
import { parseJobs, parseJobsFromExtension } from './jobsParser';
import type { LinkedInResponse, Job, JobDetail } from '@linkedin-job-applier/shared';
import type { LinkedInJobDetailRaw, LinkedInIncludedItem } from '../../types/linkedin';

/**
 * Fetches the Easy-Apply job listing from the LinkedIn Voyager API.
 * Always uses the jobSearch endpoint with easyApply:List(true) to guarantee
 * that all returned jobs support Easy Apply. The old jobCollections endpoint
 * was used as fallback but it does NOT reliably include the easyApply filter.
 */
export async function fetchJobs(
  cookie: string,
  csrf: string,
  dynamicHeaders: Record<string, string>,
  keywords?: string | null,
  remote?: boolean | null,
  past24h?: boolean | null,
): Promise<Job[]> {
  const hasKeywords = typeof keywords === 'string' && keywords.trim().length > 0;

  // Always use the jobSearch endpoint with easyApply filter — this guarantees
  // all returned jobs support Easy Apply and allows all filter combinations.
  const filters: string[] = ['easyApply:List(true)'];
  if (remote) {
    filters.push('workplaceTypes:List(2)');
  }
  if (past24h) {
    filters.push('timePostedRange:List(r86400)');
  }

  let queryVal: string;
  if (hasKeywords) {
    const encodedKeywords = encodeURIComponent(keywords!)
      .replace(/\(/g, '%28')
      .replace(/\)/g, '%29');
    queryVal = `(origin:JOB_SEARCH_PAGE_SEARCH_BUTTON,keywords:${encodedKeywords},selectedFilters:(${filters.join(',')}),spellCorrectionEnabled:true)`;
  } else {
    queryVal = `(origin:JOB_SEARCH_PAGE_SEARCH_BUTTON,selectedFilters:(${filters.join(',')}),spellCorrectionEnabled:true)`;
  }

  // Fetch 50 jobs (was 24) so after sorting by date we have a richer pool
  const apiUrl = `https://www.linkedin.com/voyager/api/voyagerJobsDashJobCards?decorationId=com.linkedin.voyager.dash.deco.jobs.search.JobSearchCardsCollection-210&count=50&q=jobSearch&query=${queryVal}&start=0`;

  logger.debug('Fetching jobs from LinkedIn API', { hasKeywords, apiUrl });

  const response = await fetch(apiUrl, {
    headers: getHeaders(cookie, csrf, dynamicHeaders),
    redirect: 'manual',
  });

  handleResponseError(response);

  const data = (await response.json()) as LinkedInResponse;
  // Save full raw response for offline inspection
  try { writeFileSync('/tmp/linkedin-jobs-raw.json', JSON.stringify(data, null, 2)); } catch { /* ignore */ }
  const jobs = parseJobs(data);

  logger.info('Fetched jobs from LinkedIn', { count: jobs.length });

  return jobs;
}

/**
 * Fetches the detail page for a single job posting.
 */
export async function fetchJobDetail(
  jobId: string,
  cookie: string,
  csrf: string,
  dynamicHeaders: Record<string, string>,
): Promise<JobDetail> {
  const apiUrl = `https://www.linkedin.com/voyager/api/jobs/jobPostings/${jobId}`;

  logger.debug('Fetching job detail', { jobId });

  const response = await fetch(apiUrl, {
    headers: getHeaders(cookie, csrf, dynamicHeaders),
    redirect: 'manual',
  });

  handleResponseError(response);

  const jsonData = (await response.json()) as { data?: LinkedInJobDetailRaw; included?: LinkedInIncludedItem[] };
  const data = jsonData.data ?? (jsonData as unknown as LinkedInJobDetailRaw);
  const included = jsonData.included ?? [];

  const applyingInfo = included.find(
    (item) => item.$type === 'com.linkedin.voyager.entities.shared.JobApplyingInfo'
  );
  const appliedOnLinkedIn = applyingInfo ? applyingInfo.applied === true : false;
  const viewedByJobPosterAt = applyingInfo?.viewedByJobPosterAt
    ? new Date(applyingInfo.viewedByJobPosterAt).toISOString()
    : null;
  const closed = applyingInfo ? applyingInfo.closed === true : false;

  const vectorImage = data.companyDetails?.logoResolutionResult?.vectorImage;
  let companyLogo: string | undefined;

  if (vectorImage?.rootUrl && vectorImage.artifacts?.length) {
    const artifact =
      vectorImage.artifacts.find((x) => x.width === 100) ??
      vectorImage.artifacts[0];
    companyLogo = vectorImage.rootUrl + artifact.fileIdentifyingUrlPathSegment;
  }

  const jobDetail: JobDetail = {
    id: jobId,
    title: data.title ?? 'Vaga desconhecida',
    description: data.description?.text ?? '<em>Sem descrição detalhada.</em>',
    location: data.formattedLocation ?? '',
    url:
      data.jobPostingUrl ??
      `https://www.linkedin.com/jobs/view/${jobId}`,
    employmentStatus: data.employmentStatus?.split(':').pop() ?? 'FULL_TIME',
    companyName: data.companyDetails?.company?.split(':').pop() ?? '',
    companyLogo,
    appliedOnLinkedIn,
    viewedByJobPosterAt,
    closed,
  };

  logger.info('Fetched job detail', { jobId, title: jobDetail.title });

  return jobDetail;
}

// Re-export the extension helper so the facade can delegate cleanly
export { parseJobsFromExtension };
