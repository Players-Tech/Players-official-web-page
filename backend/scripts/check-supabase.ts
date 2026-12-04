import dotenv from 'dotenv';

dotenv.config({ path: '../.env' });
dotenv.config({ path: '.env', override: true });

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;

if (!url || !key) {
  console.log('Supabase configuration: missing');
  process.exit(0);
}

const response = await fetch(`${url}/rest/v1/enquiries?select=id&limit=1`, {
  headers: {
    apikey: key,
    Authorization: `Bearer ${key}`,
  },
});

const body = await response.text();

console.log(`Supabase credentials: configured`);
console.log(`Enquiries table check: ${response.status === 200 ? 'ready' : `not ready (HTTP ${response.status})`}`);

const profilesResponse = await fetch(`${url}/rest/v1/profiles?select=id&limit=1`, {
  headers: {
    apikey: key,
    Authorization: `Bearer ${key}`,
  },
});
console.log(`Admin profiles table check: ${profilesResponse.status === 200 ? 'ready' : `not ready (HTTP ${profilesResponse.status})`}`);

const projectsResponse = await fetch(`${url}/rest/v1/projects?select=id&limit=1`, {
  headers: {
    apikey: key,
    Authorization: `Bearer ${key}`,
  },
});
console.log(`Projects table check: ${projectsResponse.status === 200 ? 'ready' : `not ready (HTTP ${projectsResponse.status})`}`);

if (response.status !== 200) {
  console.log(body.slice(0, 300));
  process.exitCode = 1;
}
