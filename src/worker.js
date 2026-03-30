const APEX_HOST = "bnicheer.com";
const WWW_HOST = "www.bnicheer.com";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === APEX_HOST) {
      url.hostname = WWW_HOST;
      return Response.redirect(url.toString(), 308);
    }

    return env.ASSETS.fetch(request);
  },
};
