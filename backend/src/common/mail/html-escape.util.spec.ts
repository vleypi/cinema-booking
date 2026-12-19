import { escapeHtml } from '@/common/mail/html-escape.util.js';

describe('html-escape.util', () => {
  it('escapes HTML control characters to prevent injection in email templates', () => {
    expect(escapeHtml('<script>alert("xss")</script>')).toBe('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;');
    expect(escapeHtml("Фильм 'А & Б' > 10")).toBe('Фильм &#39;А &amp; Б&#39; &gt; 10');
  });

  it('keeps plain Cyrillic and Latin text unchanged', () => {
    expect(escapeHtml('Кинотеатр «Луч» — Зал 1')).toBe('Кинотеатр «Луч» — Зал 1');
  });
});
