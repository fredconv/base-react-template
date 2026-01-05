import type { Config } from '@react-router/dev/config';

export default {
  // Configuration React Router v7
  ssr: true,
  future: {
    v3_fetcherPersist: true,
    v3_relativeSplatPath: true,
    v3_throwAbortReason: true,
  },
} satisfies Config;
