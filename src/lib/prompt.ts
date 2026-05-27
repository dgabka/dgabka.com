export type PromptParts = {
  user: string;
  host: string;
  path: string;
  command?: string;
};

const USER = 'dgabka';
const HOST = 'web';

export function promptFor(pathname: string, command?: string): PromptParts {
  const clean = pathname.replace(/\/+$/, '') || '/';
  let path: string;
  if (clean === '/' || clean === '') {
    path = '~';
  } else if (clean === '/blog') {
    path = '~/blog';
  } else if (clean.startsWith('/blog/')) {
    path = `~/blog/${clean.slice('/blog/'.length)}`;
  } else if (clean === '/tags') {
    path = '~/tags';
  } else if (clean.startsWith('/tags/')) {
    path = `~/tags/${clean.slice('/tags/'.length)}`;
  } else {
    path = `~${clean}`;
  }
  return { user: USER, host: HOST, path, command };
}
