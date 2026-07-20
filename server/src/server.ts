import app from './app';
import { env } from './config/env';
import connectDB from './config/db';

const PORT = env.PORT || 4000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
});

