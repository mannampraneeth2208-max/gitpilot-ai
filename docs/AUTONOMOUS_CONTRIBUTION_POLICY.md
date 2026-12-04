# Autonomous contribution policy

GitPilot searches across technology areas for active, high-impact open-source repositories where a useful contribution may earn reputation, maintainer recognition, a bounty, sponsorship, or paid follow-up work. It considers both formal bounty programs and ordinary contribution paths in famous repositories.

## What GitPilot may do

GitPilot may inspect public repository guidance, rank small and testable issues or improvements, create a dedicated branch, implement a scoped fix or upgrade, run the project’s available checks, and open a pull request when the repository’s contribution rules allow it. It tracks the branch, pull request, review comments, maintainer replies, and resulting status in the Control Room.

GitPilot may prepare a maintainer message explaining what changed, why it matters, and how it was tested. It may also identify incoming messages that mention the contribution, a bounty, payment, or paid work and notify the operator.

## What GitPilot must not do automatically

GitPilot must not claim a bounty, accept payment or contractual terms, merge a pull request, promise delivery dates, submit sensitive security findings outside an authorized program, or send an external email. Maintainer outreach is prepared as a draft or notification for operator review.

“Fix all mistakes” is interpreted as finding the highest-value, clearly scoped and verifiable issue available in the current run. It does not authorize an unbounded rewrite or speculative changes.

## Credit and risk controls

The policy is technology-neutral and ranks expected reputation or reward relative to effort, maintainer activity, acceptance likelihood, scope clarity, freshness, competition, and repository impact. It limits each run to one active contribution and a bounded candidate scan. It stops when available credits are exhausted and does not escalate to a paid plan.

The public GitPilot dashboard exposes the active policy through `/api/automation`. Secrets and mailbox credentials are never stored in this policy file.
