import { getCollection, type CollectionEntry } from 'astro:content';
import { parseContentId, type Lang } from '../data/site';

export type ProjectEntry = CollectionEntry<'projects'>;
export type NoteEntry = CollectionEntry<'notes'>;

export type LocalizedProject = {
  entry: ProjectEntry;
  slug: string;
};

export type LocalizedNote = {
  entry: NoteEntry;
  slug: string;
  /** Which language file was selected for display. */
  sourceLang: Lang;
  /** True when the English page falls back to the Chinese original. */
  fallback: boolean;
};

export async function getProjects(lang: Lang): Promise<LocalizedProject[]> {
  const entries = await getCollection('projects');
  return entries
    .flatMap((entry) => {
      const parsed = parseContentId(entry.id);
      return parsed.lang === lang ? [{ entry, slug: parsed.slug }] : [];
    })
    .sort((a, b) => a.entry.data.order - b.entry.data.order || a.slug.localeCompare(b.slug));
}

/**
 * Build the note list for a language.
 *
 * Chinese notes require a `.zh.md` file. The English list is the union of all
 * slugs; when a note has no `.en.md`, the Chinese original is shown with a
 * visible "English version pending" notice instead of disappearing.
 */
export async function getNotes(lang: Lang): Promise<LocalizedNote[]> {
  const entries = await getCollection('notes');
  const parsed = entries.map((entry) => ({ entry, ...parseContentId(entry.id) }));

  let notes: LocalizedNote[];
  if (lang === 'zh') {
    notes = parsed
      .filter((item) => item.lang === 'zh')
      .map((item) => ({
        entry: item.entry,
        slug: item.slug,
        sourceLang: 'zh' as const,
        fallback: false,
      }));
  } else {
    const slugs = [...new Set(parsed.map((item) => item.slug))];
    notes = slugs.flatMap((slug) => {
      const en = parsed.find((item) => item.slug === slug && item.lang === 'en');
      const zh = parsed.find((item) => item.slug === slug && item.lang === 'zh');
      const chosen = en ?? zh;
      if (!chosen) return [];
      return [
        {
          entry: chosen.entry,
          slug,
          sourceLang: chosen.lang,
          fallback: !en,
        },
      ];
    });
  }

  return notes.sort(
    (a, b) =>
      b.entry.data.date.localeCompare(a.entry.data.date) || a.slug.localeCompare(b.slug),
  );
}

export async function getProjectPaths(lang: Lang) {
  const projects = await getProjects(lang);
  return projects.map((project, index) => ({
    params: { slug: project.slug },
    props: {
      project,
      nextProject: projects[index + 1] ?? null,
    },
  }));
}

export async function getNotePaths(lang: Lang) {
  const notes = await getNotes(lang);
  return notes.map((note) => ({
    params: { slug: note.slug },
    props: { note },
  }));
}
