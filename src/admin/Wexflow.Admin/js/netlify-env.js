/**
 * Netlify deployment override (added for Yuki Nakamura).
 *
 * The Wexflow admin panel is static (HTML/JS/CSS) and can be hosted on Netlify,
 * but Wexflow.Server (the actual workflow engine + REST API) is a long-running
 * .NET process that Netlify cannot host. It must run somewhere else (Docker,
 * a VPS, Azure App Service, etc. — see src/docker in this repo).
 *
 * Set the URL below to that separately-hosted API, then this panel will work
 * on Netlify. Load this script BEFORE settings.net.js / settings.netcore.js
 * in each .html page. Leave it as an empty string to fall back to the
 * default same-host:8000 behavior (only correct if the API happens to share
 * the panel's hostname).
 */
window.WEXFLOW_API_URI = ""; // e.g. "https://your-wexflow-api.example.com/api/v1/"
