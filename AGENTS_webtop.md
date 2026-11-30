If you are reading this, you are most likely inside an Ubuntu Webtop Docker container, rather than on the Windows host.
The project is mounted at /mnt/hgf — only specific directories and files are included, so that, for example, you don’t have access to .git or .idea.
You cannot create new files in /mnt/hgf.
If you need to create files that are not part of the project, you can create them in /mnt/shared; this directory is mounted from the host.
A specific list of files or directories mounted from the host into this project's directory (/mnt/hgf/): [
src,
public,
.eslintignore,
.gitignore,
CONTRIBUTING.md,
eslint.config.js,
index.html,
kubb.config.ts,
LICENSE,
moments.txt,
package-lock.json,
package.json,
README.md,
tsconfig.app.json,
tsconfig.json,
tsconfig.node.json,
vite.config.ts,
AGENTS.md,
AGENTS_MEMORY.md,
AGENTS_webtop.md,
opencode.json
]
