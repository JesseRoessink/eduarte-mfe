export interface Account {
  gebruikersnaam: string;
  deelnemer?: {
    links: { id: number; rel: string }[];
    roepnaam: string;
    achternaam: string;
  };
}

export interface MfeConfig {
  apiUrl?: string;
  accessToken?: string;
}

class ConfigService {
  apiUrl = '/eduario/rest/v1';
  accessToken: string | null = null;
  useMockData = true;
  locale = 'nl-NL';
  account: Account | null = null;

  init(): void {
    // First try window.__MFE_CONFIG__ (set by Wicket loader)
    const mfeConfig = (window as any).__MFE_CONFIG__ as MfeConfig | undefined;
    if (mfeConfig) {
      if (mfeConfig.apiUrl) this.apiUrl = mfeConfig.apiUrl;
      if (mfeConfig.accessToken) {
        this.accessToken = mfeConfig.accessToken;
        this.useMockData = false;
        console.log('MFE: Access token ontvangen via window.__MFE_CONFIG__');
        return;
      }
    }

    // Fallback: try mount point div attributes
    const mountPoint = document.getElementById('dashboard-mfe-root');
    if (mountPoint) {
      const apiUrl = mountPoint.getAttribute('data-api-url');
      const accessToken = mountPoint.getAttribute('data-access-token');

      if (apiUrl) this.apiUrl = apiUrl;
      if (accessToken) {
        this.accessToken = accessToken;
        this.useMockData = false;
        console.log('MFE: Access token ontvangen via mount point');
        return;
      }
    }

    this.useMockData = true;
    console.log('MFE: Geen access token gevonden, gebruik mock data');
  }

  setAccount(account: Account | null): void {
    this.account = account;
  }

  get deelnemerId(): number | null {
    const link = this.account?.deelnemer?.links?.find(l => l.rel === 'self');
    return link?.id || null;
  }
}

export const config = new ConfigService();
