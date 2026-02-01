import { computed, inject, Injectable, signal } from '@angular/core';
import { MsalService } from '@azure/msal-angular';
import { AccountInfo } from '@azure/msal-browser';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private msal = inject(MsalService);

  private _account = signal<AccountInfo | null>(null);

  //public signals
  account = this._account.asReadonly();
  isLoggedIn = computed(() => this._account() != null);

  constructor() {
    const accounts = this.msal.instance.getAllAccounts();
    this._account.set(accounts.length ? accounts[0] : null);
  }

  login() {
    console.log('Initiating login redirect...');
    this.msal.loginRedirect();
  }

  logout() {
    console.log('Initiating logout redirect...');
    this.msal.logoutRedirect();
  }

  handleRedirect() {
    this.msal.handleRedirectObservable().subscribe({
      next: (result) => {
        if (result?.account) {
          console.log('Login successful, account info:', result.account);
          this._account.set(result.account);
        } else {
          console.log('No account information found in redirect result.');
        }
      },
      error: (err) => {
        console.error('MSAL handleRedirect error:', err);
      },
    });
  }
}
