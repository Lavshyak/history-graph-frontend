If you are reading this, you are most likely inside an Ubuntu Webtop Docker container, rather than on the Windows host.
The project is mounted from the host at /mnt/hgf. However, [
- .git/
- .idea/
- .vscode/
- node_modules/
- dist/

]
are mounted from a separate Docker volume named "trash" rather than from the host.
If you want to share something unrelated to the project, /mnt/shared is mounted from the host.