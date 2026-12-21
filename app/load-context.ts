/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
// Keep environment access on the server. Only public profile fields are sent
// to the browser. The resume is hosted outside the project.
const resumeUrl = process.env.PORTFOLIO_RESUME_URL?.trim() ?? '';
export const profile = {
  name: process.env.PORTFOLIO_NAME || 'Eduardo Turcios',
  email: process.env.PORTFOLIO_EMAIL?.trim() ?? '',
  github: process.env.PORTFOLIO_USERNAME || process.env.GITHUB_USERNAME || 'Ender-swe',
  resumeUrl: /^https?:\/\//i.test(resumeUrl) && URL.canParse(resumeUrl) ? resumeUrl : '',
  linkedin:
    process.env.PORTFOLIO_LINKEDIN_URL ||
    'https://www.linkedin.com/in/e-turcios-software-engineer/',
};

export type Profile = typeof profile;
