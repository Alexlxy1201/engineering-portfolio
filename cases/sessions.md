[← Case index](../README.md) &nbsp; / &nbsp; [Interactive replay ↗](https://alexlxy1201.github.io/engineering-portfolio/sessions.html#demo)

# 03 · Remote collaboration

**Who keeps control after a disconnect?** &nbsp; · &nbsp; Python · SSH

Two operators request the same shared target. When one leaves, a delayed release from the old session must never interrupt the new operator.

## My contribution

- I worked on separating incoming control from outgoing sessions and keeping the viewer connected when input ownership changes.
- I added explicit network dependencies to the build and test instructions and verified exclusive control, handoff and stale-message handling with simulated peers.

## Architecture

![Remote collaboration](../assets/sessions.svg)

Operators share a session coordinator. It assigns one current control lease to the target. A disconnect frees that lease, while a delayed release must match the active lease to take effect.

## Recorded run

The session coordinator ran in memory with three synthetic peers. No SSH connection, real desktop input or cross-device update was used in this replay.

| Step | Observed behavior | Readout |
|---|---|---|
| 1. A takes control | The coordinator grants A the only active lease for the shared target. | Operator A **Control** · Operator B **Idle** · Active leases **1** |
| 2. B requests access | A still owns the lease. The second request leaves the active count at one. | Operator A **Control** · Operator B **Idle** · Active leases **1** |
| 3. A disconnects | The coordinator clears the old lease. The target is now available. | Operator A **Offline** · Operator B **Idle** · Active leases **0** |
| 4. B retries | A new lease is issued to B, with a different identity from the previous one. | Operator A **Offline** · Operator B **Control** · Active leases **1** |
| 5. Old release arrives | The obsolete release cannot clear the new lease. B remains in control. | Operator A **Offline** · Operator B **Control** · Active leases **1** |

[Sanitized run data · JSON](../traces/sessions.json)
