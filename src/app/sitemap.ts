import { company } from "../lib/content";
export const dynamic = "force-static";
export default function sitemap() {
  return [{ url: company.url + "/" }];
}
