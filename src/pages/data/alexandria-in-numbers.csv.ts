import type { APIRoute } from 'astro';
import { STATS } from '../../data/stats';

const q = (v: string | undefined) => `"${(v ?? '').replace(/"/g, '""')}"`;
export const GET: APIRoute = () => {
  const head = ['id', 'topic', 'value', 'as_of', 'label_en', 'label_ar', 'note_en', 'source_title', 'source_publisher', 'source_url'];
  const rows = STATS.map((x) => [x.id, x.group, x.value, x.asOf, x.en.label, x.ar.label, x.en.note, x.source.title, x.source.publisher, x.source.url].map(q).join(','));
  return new Response('﻿' + [head.join(','), ...rows].join('\n') + '\n', { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
};
