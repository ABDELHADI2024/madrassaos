import { bootProtectedPage } from '../boot.js';
import { hrefForSpace } from '../session.js';

bootProtectedPage({
  async onReady({ view }) {
    window.location.replace(hrefForSpace(view.defaultSpace));
  },
});
