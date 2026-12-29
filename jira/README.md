# SV work tracker

Use the `SV` prefix for portfolio work. Assign the next unused number across epics and stories. An epic tracks an outcome that spans multiple stories. Each story links to its epic and defines a deliverable with acceptance criteria.

| Key | Type | Work | Status |
| --- | --- | --- | --- |
| [SV-1](epics/SV-1.md) | Epic | Portfolio delivery and governance | In progress |
| [SV-2](stories/SV-2.md) | Story | Protect main and adopt tracked pull requests | In progress |
| [SV-3](stories/SV-3.md) | Story | Deliver and validate the mobile portfolio experience | In review |
| [SV-4](stories/SV-4.md) | Story | Verify HTTPS after the Cloudflare cutover | Done |
| [SV-5](stories/SV-5.md) | Story | Publish AI-native product delivery reference architecture | In progress |

## Publish a story

1. Add a Markdown file under `jira/stories/` and update this index. Include the epic, goal, acceptance criteria, and status.
2. Create a feature branch from `main`, for example `feature/SV-2-protect-main`. Use the story key in the branch name and pull request title.
3. Link the story in the pull request and record validation against its acceptance criteria. Merge through the pull request. GitHub automatically deletes the merged head branch when eligible.
4. Confirm the Cloudflare production deployment. Record the pull request, deployment evidence, and final status in the story. Use **Planned**, **In progress**, **In review**, or **Done**.
