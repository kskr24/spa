import { PublicClientApplication } from '@azure/msal-browser';
import { environment } from '../../environments/environment';

export const msalInstance = new PublicClientApplication({
  auth: {
    // Read configuration from environment files to avoid hardcoding secrets/IDs in code
    clientId: environment.msal.clientId,
    authority: environment.msal.authority,
    // Use the configured redirectUri, fall back to the current origin at runtime
    redirectUri: environment.msal.redirectUri ?? window.location.origin,
  },
  cache: {
    cacheLocation: 'localStorage',
  },
});
