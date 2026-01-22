import { config, Account } from './config';

class ApiService {
  async get<T>(endpoint: string, params: Record<string, any> = {}): Promise<T> {
    const searchParams = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach(v => searchParams.append(key, v));
      } else if (value !== null && value !== undefined) {
        searchParams.append(key, String(value));
      }
    });

    const url = `${config.apiUrl}${endpoint}?${searchParams}`;
    const headers: Record<string, string> = { 'Accept': 'application/json' };

    if (config.accessToken) {
      headers['Authorization'] = 'Bearer ' + config.accessToken;
    }

    console.log('MFE: API GET:', url);
    const response = await fetch(url, { method: 'GET', headers });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
  }

  normalizeResponse<T>(data: any): T[] {
    if (Array.isArray(data)) return data;
    if (data?.items) return data.items;
    if (data?.content) return data.content;
    if (data?.results) return data.results;
    return [];
  }

  async loadAccount(): Promise<void> {
    if (config.useMockData) {
      config.setAccount({
        gebruikersnaam: 'demo.student',
        deelnemer: {
          links: [{ id: 123456, rel: 'self' }],
          roepnaam: 'Demo',
          achternaam: 'Student'
        }
      });
      console.log('MFE: Mock account geladen');
      return;
    }

    try {
      const data = await this.get<Account>('/account/me');
      config.setAccount(data);
      console.log('MFE: Account geladen:', data.gebruikersnaam);
    } catch (error) {
      console.error('MFE: Fout bij laden account:', error);
      config.setAccount(null);
    }
  }
}

export const api = new ApiService();
