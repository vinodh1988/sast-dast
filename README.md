# GitLab Pages DAST/SAST Demo

A tiny static JavaScript project ready for GitLab Pages, SAST, and DAST.

## Local usage

```sh
npm install
npm run build
npm start
```

The build copies everything from `src/` into `public/`, which is the artifact GitLab Pages publishes.

## GitLab pipeline

The `.gitlab-ci.yml` file is self-contained and does not depend on GitLab's built-in security templates.

It includes:

- `sast`: runs Semgrep against the repository source and stores `semgrep-sast-report.json`
- `build`: builds the static site into `public/`
- `pages`: deploys `public/` with GitLab Pages on the default branch
- `dast`: runs OWASP ZAP baseline scan against `$CI_PAGES_URL` and stores JSON/HTML reports in `zap-report/`

The `sast` and `dast` jobs are marked `allow_failure: true` so security findings do not block the first demo deployment. Remove that setting if you want findings to fail the pipeline.

## About GitLab templates

GitLab's built-in templates are included remotely at pipeline runtime, for example:

```yaml
include:
  - template: Jobs/SAST.gitlab-ci.yml
  - template: DAST.gitlab-ci.yml
```

They do not appear as local files in this project. Some self-managed GitLab instances or subscription tiers may not make those templates available, so this project uses direct scanner images instead.
