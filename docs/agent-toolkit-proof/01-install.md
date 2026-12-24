# 1. The Amplify skill is installed

> Omitted before publication, and marked `[omitted]`: the names of unrelated skills, and machine details.

Recorded by Claude Code on the author's Mac, before any app code was written. The home folder is shown as `~`; the only other changes to the output are the parts marked `[omitted]`.

The same three checks were first run at 2026-12-24 11:10:34 KST, just before the skill was loaded. They were run again to write this file, and the times below are from that second run.

## AWS CLI version

Run at 2026-12-24 11:11:29 KST

```console
$ aws --version
aws-cli/2.44.7 [omitted]
```

## Installed skills

Run at 2026-12-24 11:11:29 KST

```console
$ aws agent-toolkit list-installed-skills --agent claude-code --no-cli-pager
{
    "skills": [
        [omitted: 2 other skills]
        {
            "agent": "Claude Code",
            "name": "aws-amplify",
            "path": "~/.claude/skills/aws-amplify/SKILL.md"
        },
        [omitted: 23 other skills]
    ]
}
```

## Version of the `aws-amplify` skill

Run at 2026-12-24 11:11:30 KST

```console
$ grep '^version:' ~/.claude/skills/aws-amplify/SKILL.md
version: 3
$ cat ~/.claude/skills/aws-amplify/.aws-skill-metadata
{"version": "v3"}

$ shasum -a 256 ~/.claude/skills/aws-amplify/SKILL.md
14ff3d0279a0b3cd783ef6f13881cd97fbfe05a9ff7fe2bf0679a6974cfff551  ~/.claude/skills/aws-amplify/SKILL.md
```
