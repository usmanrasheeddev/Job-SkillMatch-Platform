import app from './app';
import { env } from './config/env';

const port = env.PORT || 4000;

if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Backend server listening on port ${port}`);
  });
}

export default app;
