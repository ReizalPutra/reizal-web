## Design

Read `DESIGN.md` before changing pages, components, assets, or animation. Follow the MRP kit for identity and interaction and the RE:BUILD tokens for layout and typography.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Feature workflow

- Follow the task list in `build_plan.md`. Work on one feature per branch from the latest local `main`. Use `feat/`, `fix/`, or `chore/` and a short topic.
- Use short, descriptive branch and CI names without a project prefix.
- Keep commits scoped to the task. Run `pnpm check`, `pnpm build`, and the task's acceptance tests. Include relevant screenshots for visual changes.
- With a configured remote and authorization to publish, open a pull request into `main` using the repository template. Follow the repository review and merge rules.
- For local-only work without a remote, merge the tested branch into `main` with `git merge --no-ff`. Do not merge incomplete work or bypass a requested review.
- Record progress in `build_plan.md`. Never commit directly to `main`.
