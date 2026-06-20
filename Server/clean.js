import fs from 'fs';
import path from 'path';

const distPath = path.resolve('dist');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function clean(dir, retries = 5, delay = 200) {
  for (let i = 0; i < retries; i++) {
    try {
      if (fs.existsSync(dir)) {
        fs.rmSync(dir, { recursive: true, force: true });
      }
      console.log(`Successfully cleaned ${dir} directory.`);
      return;
    } catch (err) {
      if (i === retries - 1) {
        console.warn(`Warning: Could not clean directory ${dir} after ${retries} attempts: ${err.message}`);
        // Do not throw to allow build to continue if files can be overwritten by tsc
        return;
      }
      console.log(`Clean directory locked, retrying in ${delay}ms... (Attempt ${i + 1}/${retries})`);
      await sleep(delay);
    }
  }
}

clean(distPath);
