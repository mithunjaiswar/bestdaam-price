// Lets plain Node run the app's lib/ modules, which use extensionless
// relative imports ("./deals") the way Next.js resolves them.
import { register } from "node:module";

register(
  "data:text/javascript," +
    encodeURIComponent(`
      export async function resolve(specifier, context, next) {
        if (/^\\.{1,2}\\//.test(specifier) && !/\\.[cm]?js$|\\.json$/.test(specifier)) {
          try {
            return await next(specifier + ".js", context);
          } catch {}
        }
        return next(specifier, context);
      }
    `),
  import.meta.url
);
