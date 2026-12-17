import { getCollection } from 'astro:content';

/** Published projects, sorted by `order` then most recent date. */
export async function getProjects() {
  const all = await getCollection('projects', ({ data }) => !data.draft);
  return all.sort(
    (a, b) => a.data.order - b.data.order || (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0),
  );
}

/** Credentials: obtained first (by order), then upcoming. */
export async function getCredentials() {
  const all = await getCollection('credentials');
  return all.sort(
    (a, b) =>
      Number(a.data.status === 'upcoming') - Number(b.data.status === 'upcoming') || a.data.order - b.data.order,
  );
}
