# Contributing

This project is **proprietary and source-available**. It is **not** open source.
See [`LICENSE`](LICENSE) for the terms. By default, the only thing the general
public may do is **view** the source code published on GitHub.

## Where development happens

- The **GitHub repository** (`https://github.com/Lavshyak/history-graph-frontend`)
  stays public as-is and is used for viewing and publishing. It is not the
  active development repository.
- Active development happens **only** in the Owner's **private self-hosted
  Forgejo repository**. Access is restricted to the Owner and the accounts
  granted access (currently Falny's Forgejo account).

## Who may contribute

Only people listed in **Schedule A of the [`LICENSE`](LICENSE)** (currently
`@Falny`) may modify the code, keep a fork, and submit changes back.
We plan to replace this arrangement with a written contract; once signed, that
contract governs and overrides this document.

## Fork rules

1. **GitHub fork:** an Authorized Collaborator may keep an existing public GitHub
   fork and update it **only** with commits the Owner has published to the GitHub
   repository (including the collaborator's own commits published by the Owner).
   Keep it public, identified as a fork, and keep `LICENSE` and all copyright
   notices intact.
2. **Forgejo fork:** an Authorized Collaborator may fork the private Forgejo
   repository. Keep the fork private / access-restricted and keep `LICENSE` and
   all copyright notices intact.
3. **Forbidden:** pushing, mirroring, syncing or otherwise making Forgejo-originated
   code, commits, branches or patches available on GitHub or any other public
   location. Only the Owner publishes Forgejo code to GitHub.

## How to submit changes

1. Work on your changes in the Forgejo repository (or a Forgejo fork).
2. Within the access level and repository settings the Owner grants, you may
   create branches in the Forgejo repository, push commits to them, open
   pull/merge requests, review and approve them, and merge them into any branch
   (including the default one). You must not grant access to your Forgejo fork
   (or any other copy of the Forgejo repository) to anyone the Owner has not
   granted access to the original Forgejo repository.
3. Open a pull request to the `main` branch **in Forgejo** (or send a patch to the
   Owner). Do not submit Forgejo-only changes as a GitHub pull request.
4. Keep commits focused and describe *why* the change is needed.

## Licensing of your contribution

By opening a pull request or otherwise submitting a contribution, you agree to
**Section 6 of the [`LICENSE`](LICENSE)**: you grant the Owner (Lavshyak) a
perpetual, worldwide, irrevocable, royalty-free, sublicensable right to use,
reproduce, modify, distribute and relicense your contribution, in whole or in
part, under any terms, including as closed-source software, and to publish it in
the GitHub repository or elsewhere. If you do not agree to this, do not submit a
contribution.
