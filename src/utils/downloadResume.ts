import {portfolioData} from '../data/portfolioData';

/**
 * Triggers a clean browser download of Rahul Dubey's actual resume PDF
 * saved under the filename "Rahul_Dubey_Resume.pdf".
 */
export async function downloadResumePdf(): Promise<boolean> {
  const {resumeUrl, resumeDownloadName} = portfolioData.personal;

  try {
    const response = await fetch(resumeUrl);
    if (!response.ok) {
      throw new Error(`Unable to fetch resume (${response.status})`);
    }
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = resumeDownloadName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
    return true;
  } catch {
    // Fallback to direct anchor download attribute
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = resumeDownloadName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    return false;
  }
}
