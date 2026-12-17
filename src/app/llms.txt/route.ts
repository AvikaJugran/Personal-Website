import { getCanonicalUrl, siteConfig } from "@/config/site";
import { authorFaqData } from "@/data/faq";
import { literaryCollections, poemsData } from "@/data/writings";

export const dynamic = "force-static";

export function GET() {
  const poemLinks = poemsData
    .map(
      (poem) =>
        `- [${poem.title}](${getCanonicalUrl(`/poems/${poem.slug}/`)}) (${poem.dateLabel}): ${poem.excerpt}`,
    )
    .join("\n");

  const profileLinks = siteConfig.socialPlaceholders
    .map((social) => `- [${social.label}](${social.href})`)
    .join("\n");

  const faqSummary = authorFaqData
    .map((item) => `- **${item.question}** ${item.answer}`)
    .join("\n");

  const body = `# ${siteConfig.name}

> ${siteConfig.name} (also known as Avika, Avika Jugran Writer, and pen name A.J. / AJ) is an Indian writer, poet, and literary observer. This is her official literary archive featuring original poetry, narrative prose, short fiction, essays, and her forthcoming novel "You Are the Reason".

## Entity & Identity Summary

- **Full Name:** ${siteConfig.name}
- **Commonly Searched As:** Avika Jugran, Avika, Avika Jugran writer, Avika Jugran poet, A.J., AJ
- **Role:** ${siteConfig.author.role} (Indian writer and poet)
- **Languages:** English, Hindi (including Hinglish)
- **Canonical Website:** ${getCanonicalUrl("/")}
- **Contact Email:** ${siteConfig.author.email}
- **Full Corpus for LLMs:** ${getCanonicalUrl("/llms-full.txt").replace(/\/$/, "")}

## Core Pages

- [Home — ${siteConfig.name}](${getCanonicalUrl("/")}): Official literary archive, selected writings, and author overview.
- [About & Biography](${getCanonicalUrl("/about/")}): Biographical note, literary philosophy, correspondence, and FAQ about ${siteConfig.name}.
- [Poems & Poetry Archive](${getCanonicalUrl("/poems/")}): Complete archive of original poems by ${siteConfig.name}.
- [Novels](${getCanonicalUrl("/novels/")}): ${literaryCollections.find((c) => c.slug === "novels")?.longDescription ?? "Long-form fiction by Avika Jugran."}

## Published Poems

${poemLinks}

## Forthcoming Works

- [You Are the Reason](${getCanonicalUrl("/novels/")}): Forthcoming novel by ${siteConfig.name}.

## Frequently Asked Questions

${faqSummary}

## Official External Profiles

${profileLinks}
- [Medium (@avikawrites17)](https://medium.com/@avikawrites17)
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
