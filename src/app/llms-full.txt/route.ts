import { getCanonicalUrl, siteConfig } from "@/config/site";
import { authorFaqData } from "@/data/faq";
import { poemsData } from "@/data/writings";

export const dynamic = "force-static";

export function GET() {
  const poemsMarkdown = poemsData
    .map((poem) => {
      const text = poem.stanzas.map((stanza) => stanza.join("\n")).join("\n\n");
      const externalLines = [
        poem.mediumUrl ? `- Medium: ${poem.mediumUrl}` : null,
        poem.substackUrl ? `- Substack: ${poem.substackUrl}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      return `### ${poem.plateNumber}. ${poem.title}

- Canonical URL: ${getCanonicalUrl(`/poems/${poem.slug}/`)}
- Author: ${siteConfig.name}
- Genre: Poetry
- Date: ${poem.dateLabel}
- Reading Time: ${poem.readingTime}
- Language: ${poem.inLanguage ?? "en"}
${externalLines ? `${externalLines}\n` : ""}
${text}`;
    })
    .join("\n\n---\n\n");

  const faqMarkdown = authorFaqData
    .map((item) => `### ${item.question}\n\n${item.answer}`)
    .join("\n\n");

  const profilesMarkdown = siteConfig.socialPlaceholders
    .map((social) => `- ${social.label}: ${social.href}`)
    .join("\n");

  const body = `# ${siteConfig.name} — Complete Literary Archive & Author Corpus

> Official machine-readable archive of ${siteConfig.name} (Avika / Avika Jugran writer / A.J.), Indian writer and poet.

## Author Profile

- **Name:** ${siteConfig.name}
- **Also Known As:** Avika, Avika Jugran writer, Avika Jugran poet, A.J., AJ, avikawrites17, blehhavuu
- **Nationality:** Indian
- **Occupation:** Writer, Poet, Literary Observer
- **Languages:** English, Hindi (Hinglish)
- **Official Website:** ${getCanonicalUrl("/")}
- **Email:** ${siteConfig.author.email}

### Biography

"Pen is my greatest weapon and heart is my greatest source of information."

Avika Jugran is an Indian writer, poet, and literary enthusiast whose work draws inspiration from personal experiences, human emotions, memories, and the quieter complexities of life. Her writing is deeply introspective, often carrying a melancholic undertone that finds beauty in longing, solitude, reflection, and the unspoken dimensions of human experience.

Particularly drawn to poetry, Avika considers writing a language of its own — one capable of expressing what ordinary conversation sometimes cannot. Much of her work emerges from real-life experiences, translated into verses and reflections that seek to give meaning to emotions often left unexpressed.

Her literary interests extend beyond poetry to narrative prose, short fiction, essays, and long-form fiction. Aspiring to pursue the formal study of literature at a distinguished British university, Avika hopes to deepen her understanding of literary traditions and continue developing her literary voice.

---

## Forthcoming Novel

### You Are the Reason

- **Author:** ${siteConfig.name}
- **Format:** Novel (Forthcoming)
- **Archive URL:** ${getCanonicalUrl("/novels/")}
- **Status:** Reserved for future novel synopsis and opening chapter.

---

## Complete Original Poems (${poemsData.length} Works)

${poemsMarkdown}

---

## Frequently Asked Questions (FAQ)

${faqMarkdown}

---

## Official Profiles & Verification Links

${profilesMarkdown}
- Medium (@avikawrites17): https://medium.com/@avikawrites17
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
