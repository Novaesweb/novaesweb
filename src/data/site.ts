export const SITE_URL = "https://novaesweb.site";
export const SITE_NAME = "NovaesWeb";
export const SITE_LOGO_URL = `${SITE_URL}/favicon.png`;
export const SITE_OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;
export const WHATSAPP_E164 = "+5551991189293";

export const siteUrl = (path = "/") => {
  if (!path || path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
};
