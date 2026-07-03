import { groq } from "next-sanity";

const postFields = groq`
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  category,
  excerpt,
  coverImage,
  body
`;

export const postsQuery = groq`
  *[_type == "post"] | order(publishedAt desc) {
    ${postFields}
  }
`;

export const latestPostsQuery = groq`
  *[_type == "post"] | order(publishedAt desc)[0...$limit] {
    ${postFields}
  }
`;

export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0] {
    ${postFields}
  }
`;

export const postSlugsQuery = groq`
  *[_type == "post" && defined(slug.current)].slug.current
`;

export const teamFields = groq`
  _id, name, "slug": slug.current, role, photo, degrees, bio,
  researchAreas, links, order
`;

export const teamQuery = groq`
  *[_type == "teamMember"] | order(order asc, name asc) {
    ${teamFields}
  }
`;

export const teamMemberBySlugQuery = groq`
  *[_type == "teamMember" && slug.current == $slug][0] {
    ${teamFields}
  }
`;

export const teamSlugsQuery = groq`
  *[_type == "teamMember" && defined(slug.current)].slug.current
`;

export const aboutQuery = groq`
  *[_type == "aboutPage"][0] {
    title, intro, mission, vision, history, coverImage
  }
`;

export const resourcesByTypeQuery = groq`
  *[_type == "resourceItem" && type == $type] | order(date desc) {
    _id, title, "slug": slug.current, type, description, url, date, coverImage
  }
`;

export const resourceBySlugQuery = groq`
  *[_type == "resourceItem" && slug.current == $slug][0] {
    _id, title, "slug": slug.current, type, description, url, date, coverImage, body
  }
`;

export const resourceSlugsByTypeQuery = groq`
  *[_type == "resourceItem" && type == $type && defined(slug.current)].slug.current
`;

export const settingsQuery = groq`
  *[_type == "siteSettings"][0] {
    title, shortTitle, mission, email, socials
  }
`;

export const homeQuery = groq`
  *[_type == "homePage"][0] {
    heroBadge, heroTitle, heroSubtitle, heroCtaPrimary, heroCtaSecondary,
    missionEyebrow, missionTitle, missionText, missionLinkLabel,
    newsEyebrow, newsTitle, newsText, newsLinkLabel,
    resourcesEyebrow, resourcesTitle,
    resourceCards, contactTitle, contactText, contactButton
  }
`;

export const sectionsSettingsQuery = groq`
  *[_type == "sectionsSettings"][0] {
    archiveTimelineUrl, vinculo, archivo, investigacion, publicacion, dato
  }
`;
