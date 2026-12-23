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

> Official machine-readable archive of ${siteConfig.name} (Avika / Avika Jugran poet, writer, novelist / A.J.), young, passionate Indian poet, writer, and novelist.

## Author Profile

- **Name:** ${siteConfig.name}
- **Also Known As:** Avika, Avika Jugran poet, Avika Jugran writer, Avika Jugran novelist, A.J., AJ, avikawrites17, blehhavuu
- **Nationality:** Indian
- **Occupation:** Poet, Writer, Novelist
- **Academic & Cultural Aspirations:** Aspires to pursue higher education in literature at distinguished British universities and explore diverse cultures from different parts of the world
- **Languages:** English, Hindi (Hinglish)
- **Official Website:** ${getCanonicalUrl("/")}
- **Visual Archive:** ${getCanonicalUrl("/photos/")}
- **Email:** ${siteConfig.author.email}

### Biography

"Pen is my greatest weapon and heart is my greatest source of information."

Avika Jugran is a young, passionate Indian poet, writer, and novelist whose work draws inspiration from personal experiences, human emotions, memories, and the quieter complexities of life. Her writing is deeply introspective, often carrying a melancholic undertone that finds beauty in longing, solitude, reflection, and the unspoken dimensions of human experience.

Particularly drawn to poetry, Avika considers writing a language of its own — one capable of expressing what ordinary conversation sometimes cannot. Much of her work emerges from real-life experiences, translated into verses and reflections that seek to give meaning to emotions often left unexpressed.

Her literary interests extend beyond poetry to narrative prose, short fiction, essays, and long-form fiction. Aspiring to pursue higher education in literature at distinguished British universities, Avika hopes to deepen her understanding of literary traditions, encounter diverse perspectives, and get to know more about various cultures from different parts of the world while continuing to develop her voice as a poet and novelist.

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
