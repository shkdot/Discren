import React from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { PassThrough } from 'node:stream';
import { StaticRouter } from 'react-router-dom';
import { AppContent } from './App';

interface SeoValues {
  title: string;
  description?: string;
  ogType?: string;
  ogImage?: string;
  ogImageAlt?: string;
  canonicalPath?: string;
  noIndex?: boolean;
}

declare global {
  // eslint-disable-next-line no-var
  var __PRERENDER_SEO__: SeoValues | undefined;
}

/** Render one route to HTML text for the build-time prerender script. */
export async function render(url: string): Promise<{ html: string; seo: SeoValues | undefined }> {
  globalThis.__PRERENDER_SEO__ = undefined;

  const html = await new Promise<string>((resolve, reject) => {
    let out = '';
    const { pipe } = renderToPipeableStream(
      <StaticRouter location={url}>
        <AppContent />
      </StaticRouter>,
      {
        onAllReady() {
          const stream = new PassThrough();
          stream.on('data', (chunk) => {
            out += chunk.toString();
          });
          stream.on('end', () => resolve(out));
          stream.on('error', reject);
          pipe(stream);
        },
        onError(error) {
          reject(error);
        },
      }
    );
  });

  return { html, seo: globalThis.__PRERENDER_SEO__ };
}
