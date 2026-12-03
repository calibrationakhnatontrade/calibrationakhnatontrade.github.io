window.APP_CONFIG = {
  /* Same server as Akhnaton Devices: same people, same PINs, same company list */
  API_URL: 'https://script.google.com/macros/s/AKfycbyGBDEt4H-ztqnH-XNy2N7_iMVJu39va2w7pNfhhEQJFOaheQFR6PYhHEj6tm-40wUT/exec',
  /* Files server: reads the copy of the SharePoint folder on Google Drive (Apps Script web app URL) */
  FILES_URL: '',
  /* Microsoft sign-in for SharePoint – paste the "Application (client) ID" from Microsoft Entra here */
  MS_CLIENT_ID: '',
  MS_TENANT: 'organizations',
  /* Where the calibration files live */
  SP_SITE_URL: 'https://evapharma.sharepoint.com/sites/CalibrationValidationTeam2',
  CERT_PATH: 'General/Certificates',
  /* Online datasheet search (Google Apps Script + Gemini with Google Search) – see server/Datasheets.gs */
  /* Shared jobs (Google Apps Script – see server/Jobs.gs): every job open for the whole team, with its history */
  JOBS_URL: 'https://script.google.com/macros/s/AKfycbwh-3r2HJmem3I1GeUu8--3D11nDI1n7wrHhtCF-_FMrbQonbS0C2Ae3t1MXpegcA/exec',
  JOBS_KEY: 'akhnaton-jobs-2026',
  DS_URL: 'https://script.google.com/macros/s/AKfycbzRtkK4EjuGa3fHD11NEDCL_D7W69-iMVENxulRbl9xaD8XjNBuT-uQqWdKSglY3oGm/exec',
  DS_KEY: 'akhnaton2026'
};
