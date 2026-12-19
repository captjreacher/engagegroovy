# EngageGroovy holding page handoff

## Preserved site

The original static site and repository state are retained at the annotated Git tag `archive/engagegroovy-pre-holding-page` (commit `446af291925327b76b6c3bd6add917bd592e338e`). To restore the original homepage, check out that tag or restore `site/index.html` and `site/assets/styles.css` from it.

## Before production release

- Set the verified auction listing URL in `site/assets/holding-config.js`. The purchase button remains disabled until `auctionUrl` is supplied.
- Add the supplied, authentic MaximisedAI combined branding strip to `site/assets/` and update the footer to use that asset. It was not present in this checkout, so the current footer is a text-only placeholder and does not recreate the required gradient/logo strip.
- The ChatGPT business registration, AI readiness assessment, and tradie package tiles use the URLs supplied by the user. The small-business website tile has been removed. Verify the destinations from a network that can reach maximisedai.com before production release.
- Compare colours, typography, and service tiles against maximisedai.com. That site was unreachable under this environment's current network policy.

## Hosting and integration

The existing deployment remains the static cPanel workflow in `.github/workflows/deploy-cpanel.yml`; this change does not deploy anything. The holding page has no forms, third-party scripts, new dependencies, backend changes, or database changes.
