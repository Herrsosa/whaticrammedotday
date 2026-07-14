import { permanentRedirect } from "next/navigation";

export default function LegacyArticleRedirect() {
  permanentRedirect("/articles/jevons-paradox-ai-buildout");
}
