# Project operations

The project is managed entirely through version-controlled files in the repository. **GitHub Issues and GitHub Projects are deliberately not used.**

The authoritative planning records are stored under the repository's `project/` directory:

| Record | Location |
|---|---|
| Work items and backlog | [project/work-items](https://github.com/zharia/computational-xenobiology/tree/main/project/work-items) |
| Workstreams | [project/workstreams](https://github.com/zharia/computational-xenobiology/tree/main/project/workstreams) |
| Milestones | [project/milestones](https://github.com/zharia/computational-xenobiology/tree/main/project/milestones) |
| Sprint plans and reviews | [project/sprints](https://github.com/zharia/computational-xenobiology/tree/main/project/sprints) |
| Decision records | [project/decisions](https://github.com/zharia/computational-xenobiology/tree/main/project/decisions) |
| Strategic roadmap | [project/roadmap.md](https://github.com/zharia/computational-xenobiology/blob/main/project/roadmap.md) |

Each work item is a Markdown file with YAML front matter. Its metadata is the single source of truth for status, priority, ownership, workstream, milestone, sprint and dependencies. Sprint plans and milestone documents reference work-item IDs rather than duplicating task state.

See the [project operating model](https://github.com/zharia/computational-xenobiology/blob/main/project/README.md) and [contribution guide](https://github.com/zharia/computational-xenobiology/blob/main/CONTRIBUTING.md) for the workflow.
