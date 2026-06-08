export function stripReadingTime(html: string): string {
  return html.replace(/<span[^>]*class="[^"]*span-reading-time[^"]*"[^>]*>.*?<\/span><\/span>\s*/s, '').trim();
}
