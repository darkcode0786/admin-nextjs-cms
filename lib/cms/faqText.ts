export function plainQuestion(value: string) {
  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export function faqAnswerHtml(value: string) {
  return value
    .replace(/<a\s+href="([^"]*)"[^>]*>/gi, (_match, href: string) => {
      const local = href.match(/^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?(\/.*)?$/i);
      const safe = local
        ? local[1] || "/"
        : href.startsWith("/") || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")
          ? href
          : "#";
      return `<a href="${safe}" class="font-semibold text-blue underline">`;
    })
    .replace(/<(\/?)(p|br|strong|b|em|i|ul|ol|li)\b[^>]*>/gi, (_match, slash: string, tag: string) => `<${slash}${tag.toLowerCase()}>`)
    .replace(/<(?!\/?(?:a|p|br|strong|b|em|i|ul|ol|li)\b)[^>]*>/gi, "");
}
