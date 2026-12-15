# Adaptive control, learning and feedback

Adaptive behaviour emerges from repeated interaction between an agent and its environment. The agent senses, acts, receives consequences and changes its future behaviour. For CX, this loop is central to investigating how unfamiliar organisms might move, forage, stabilise, communicate or survive in changing environments.

A moving body is not itself a controller. A complete account distinguishes the physical plant, its sensors, the controller, the learning mechanism and the environment that closes the loop.

## A useful decomposition

| Component | Question |
|---|---|
| Environment | What external dynamics, disturbances and constraints act on the organism? |
| Body and actuators | How are control signals converted into forces and movement? |
| Sensors and observations | What can the organism measure, at what resolution, latency and noise? |
| Controller | How are observations converted into actions? |
| Adaptation | Which parameters or representations change with experience? |
| Feedback and teaching signals | What discrepancy or consequence drives the change? |
| Evaluation | Does the resulting behaviour remain stable, efficient and robust outside its training conditions? |

This decomposition prevents a common modelling error: allowing a controller to read hidden simulator state that the represented organism could not sense.

## Distinguish the signals

The word *error* is often used too loosely. CX models should declare the signal's mathematical definition, reference, sign convention, recipient and update rule.

- **Task error:** discrepancy between a desired outcome and the measured outcome.
- **Sensory prediction error:** discrepancy between a predicted observation and the observation received.
- **State-estimation innovation:** discrepancy used to update an estimate of hidden state.
- **Reward-prediction error:** discrepancy between predicted and received reward, often used in reinforcement learning.
- **Control error:** a task- or state-space discrepancy supplied to a feedback controller.

These signals can be related, but they are not interchangeable. A model must not silently treat reward as a direct measure of sensory mismatch or mechanical error.

## Control and learning are different timescales

A useful architecture may contain several nested processes:

1. **Fast feedback:** stabilises movement and responds to immediate disturbances.
2. **Predictive correction:** anticipates the consequences of an action and adjusts it before or during execution.
3. **Online adaptation:** updates controller parameters or internal predictions as conditions change.
4. **Longer-horizon learning:** changes a policy or strategy through accumulated experience.

The timescales need not be strictly separated, but their roles should be explicit. A slow reinforcement-learning update is not a substitute for a fast stabilising reflex; a fast correction mechanism does not by itself solve long-horizon planning.

## Candidate approaches

Choose the simplest approach that answers the research question, then compare it against alternatives.

- **Classical feedback control:** proportional–integral–derivative control, state feedback and robust control.
- **Central pattern generators and coupled oscillators:** rhythmic coordination, gait generation and phase coupling.
- **Model-based and predictive control:** use an explicit or learned model to anticipate future states and select actions.
- **Reinforcement learning:** improve policies using reward or return signals from interaction.
- **Imitation and supervised learning:** learn from demonstrated actions or target trajectories.
- **Adaptive control:** update model or controller parameters as system dynamics change.
- **Collective and decentralised control:** coordinate multiple agents through local observations and interactions.
- **Hybrid architectures:** combine a policy or planner with specialised fast feedback and predictive correction.

Do not assume that a biologically inspired architecture is automatically more accurate, efficient or robust. Those are empirical questions to be tested against well-chosen baselines.

## Related software: CerebRL

[CerebRL](https://github.com/zharia/CerebRL) explores a hybrid actor–critic and cerebellar-inspired architecture. Its stated design uses a spiking, biologically structured forward model to predict and refine actions, with circuit-level teaching and feedback mechanisms.

The project is relevant to CX because it makes several architectural questions concrete:

- how a learned predictor can contribute to action refinement;
- how a specialised circuit can coexist with a general reinforcement-learning agent;
- how learning signals can be associated with distinct circuit components;
- how internal predictions and corrections can be exposed for analysis.

See the [CerebRL project note](../software/cerebrl.md) for scope, repository status and caveats. CerebRL is a related research prototype, not a CX dependency. Its README and benchmark contracts are project documentation, not independent biological validation.

## Applying this to the locomotion laboratory

The public locomotion scenes currently illustrate movement strategies and selected environmental interactions. They are not yet a comparative adaptive-control experiment. A next-stage research version could introduce a controlled task for each modality:

- **Springing:** adapt leg stiffness or timing to changes in ground compliance.
- **Swimming:** adjust body-wave amplitude and phase as current direction or viscosity changes.
- **Burrowing:** adapt wave direction and amplitude to packing density or substrate resistance.
- **Gliding:** adjust posture in response to wind and lift disturbances.
- **Jetting:** adapt pulse timing and strength to fluid conditions and desired trajectory.
- **Swarming:** compare local alignment and separation rules under changing density or disturbance.

For each task, expose the observation available to the controller, the action it may choose, the physical or behavioural outcome, and the learning signal. Compare a fixed controller, a conventional feedback controller and a learning or predictive controller under the same conditions.

The first experiments should be small and falsifiable. For example: *after a controlled change in substrate resistance, does an adaptive burrower recover its forward speed more quickly than a fixed-wave baseline, without increasing energy expenditure beyond a declared tolerance?*

## Validation requirements

At minimum, report:

- the plant and environment equations or update rules;
- the controller's observation and action spaces;
- sensor noise, delay, range and hidden-state restrictions;
- the definition and scale of every feedback or learning signal;
- training conditions, random seeds and held-out conditions;
- baseline controllers and ablation tests;
- stability, performance, energy and recovery metrics;
- sensitivity to parameter changes and disturbances;
- the evidence class and domain of validity.

A successful simulation demonstrates behaviour under its implemented assumptions. It does not establish that the controller is biologically realistic or that the represented organism could exist.

## Further reading

- [CerebRL](https://github.com/zharia/CerebRL) — biologically inspired cerebellar reinforcement-learning research prototype.
- [Simulated locomotion across modalities](../library/simulated-locomotion.md) — locomotion mechanisms, mechanics, energetics and control.
- [Model validation](validation.md) — evidential levels and validation discipline.
- [Reproducibility](reproducibility.md) — reproducible computational work.
