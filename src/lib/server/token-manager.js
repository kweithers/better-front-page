import { TWITCH_CLIENT_SECRET } from '$env/static/private';

let cachedToken = null;
let tokenExpiresAt = 0;
const EXPIRY_BUFFER_MS = 5 * 60 * 1000;

export async function getAppAccessToken() {
  if (cachedToken && Date.now() < tokenExpiresAt) {
    return cachedToken;
  }

  const url = new URL('https://id.twitch.tv/oauth2/token');
  url.searchParams.set('client_id', 'inzsbvgt26ismaczn8ndeq8lq6gueh');
  url.searchParams.set('client_secret', TWITCH_CLIENT_SECRET);
  url.searchParams.set('grant_type', 'client_credentials');

  const response = await fetch(url.toString(), { method: 'POST' });
  if (!response.ok) {
    throw new Error(`Twitch token fetch failed: ${response.status}`);
  }

  const data = await response.json();
  cachedToken = data.access_token;
  tokenExpiresAt = Date.now() + (data.expires_in * 1000) - EXPIRY_BUFFER_MS;
  return cachedToken;
}
