import Resolver from '@forge/resolver';
import { webTrigger } from "@forge/api";

const resolver = new Resolver();

resolver.define('getWebtriggerUrl', async (req) => {
  console.log(req);

  const webtriggerUrl = await webTrigger.getUrl("web-trigger");

  return webtriggerUrl;
});

export const handler = resolver.getDefinitions();
