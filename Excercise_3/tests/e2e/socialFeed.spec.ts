import { expect, test } from '@playwright/test';

test('Sprint 1 feed exposes semantic landmarks and a keyboard-operable evidence dialog', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Every voice.');
  await expect(page.getByRole('heading', { name: 'Stories' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Evidence stream' })).toBeVisible();
  const submit = page.getByRole('button', { name: /submit evidence/i });
  await submit.focus(); await expect(submit).toBeFocused();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Upload evidence' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByLabel('Evidence description')).toBeVisible();
  await expect(dialog.getByLabel('Evidence file')).toBeVisible();
  await page.keyboard.press('Escape'); await expect(dialog).toBeHidden();
  await expect(submit).toBeFocused();
  const snapshot = await page.locator('body').ariaSnapshot();
  expect(snapshot).toContain('Evidence stream');
});

test('Sprint 1 auth dialog has labelled fields and keyboard close', async ({ page }) => {
  await page.goto('/');
  const signIn = page.getByRole('button', { name: 'Sign in' });
  await signIn.click();
  const dialog = page.getByRole('dialog', { name: 'Sign in' });
  await expect(dialog.getByLabel('Email')).toBeVisible();
  await expect(dialog.getByLabel('Password')).toBeVisible();
  await page.keyboard.press('Escape'); await expect(dialog).toBeHidden();
});

test('Sprint 1 PostStream actions expose pressed state and keyboard focus', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(async () => {
    const reactPath = '/node_modules/.vite/deps/react.js';
    const reactDomPath = '/node_modules/.vite/deps/react-dom_client.js';
    const componentPath = '/src/components/PostStream.tsx';
    const [React, ReactDOM, component] = await Promise.all([
      import(reactPath),
      import(reactDomPath),
      import(componentPath),
    ]);
    const host = document.createElement('div'); document.body.append(host);
    ReactDOM.default.createRoot(host).render(React.default.createElement(component.PostStream, { posts: [{ _id: 'fixture-post', authorUid: 'fixture', username: 'Test', caption: 'Verified evidence fixture', mediaUrl: 'https://example.com/evidence.jpg', createdAt: '2026-12-20T00:00:00.000Z' }] }));
    Object.defineProperty(navigator, 'share', { configurable: true, value: async () => undefined });
  });
  const post = page.getByRole('article').filter({ hasText: 'Verified evidence fixture' });
  const like = post.getByRole('button', { name: 'Like post by Test' });
  await expect(like).toHaveAttribute('aria-pressed', 'false');
  await like.focus(); await expect(like).toBeFocused(); await page.keyboard.press('Enter');
  await expect(post.getByRole('button', { name: 'Unlike post by Test' })).toHaveAttribute('aria-pressed', 'true');
  const verify = post.getByRole('button', { name: 'Verify post by Test' });
  await verify.click(); await expect(post.getByRole('button', { name: 'Remove verification from post by Test' })).toHaveAttribute('aria-pressed', 'true');
  const share = post.getByRole('button', { name: 'Share post by Test' });
  await share.click(); await expect(post.getByRole('button', { name: 'Shared post by Test' })).toHaveAttribute('aria-pressed', 'true');
});
