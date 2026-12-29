import { bootProtectedPage } from '../boot.js';
import { hrefForLanding } from '../session.js';

bootProtectedPage({
  async onReady({ view }) {
    window.location.replace(hrefForLanding(view));
  },
});
