# L01 — Substrate locomotion: controlled SLIP runner

**Experiment ID:** CX-LOCO-0001  
**Status:** Model specification; implementation pending  
**Evidence class:** Physically plausible reduced-order model  
**Primary modality:** Terrestrial / substrate-supported

## Research question

How do different touchdown-control strategies regulate forward speed and recover from perturbations when the body–ground mechanics are held constant?

The experiment deliberately separates the locomotor plant from its controller. It uses one spring-loaded inverted pendulum (SLIP) plant and compares control policies acting on that plant.

## Physical abstraction

The SLIP model represents a runner as a point mass (m) supported by a massless, axial spring leg of rest length (l_0) and stiffness (k). During stance, the foot is fixed relative to the substrate and the leg transmits a compressive spring force. During flight, the mass follows ballistic motion under gravity.

For a stance foot at ((x_f,0)), mass position ((x,z)), leg length (r), and unit vector (hat{r}) from foot to mass:

[
r = sqrt{(x-x_f)^2+z^2}
]

[
mathbf{F}_{leg} =
egin{cases}
k(l_0-r)hat{r}, & r < l_0 \
0, & r geq l_0
end{cases}
]

The stance equations are:

[
mddot{x}=F_{leg,x}, qquad
mddot{z}=F_{leg,z}-mg
]

During flight:

[
mddot{x}=0, qquad mddot{z}=-mg
]

This idealisation omits leg mass, joint torques, muscle dynamics, foot compliance, finite contact patches, frictional slip and active work during stance. Those omissions are deliberate and must remain visible in interpretation.

## Hybrid events

The simulation is a hybrid dynamical system. It must define and test:

- touchdown: descending mass reaches the prescribed leg geometry and a new stance foot is placed;
- stance: leg force is active only under compression;
- liftoff: the leg returns to rest length while extending;
- flight: ballistic dynamics continue until the next touchdown;
- failure: no feasible contact, excessive penetration, loss of forward progression or state outside declared bounds.

The event detector must avoid artificial energy injection caused by time-step-dependent switching. Event interpolation or a convergence study over time step is required.

## Controller comparison

### Controller A — phase-driven CPG

A central-pattern-generator-inspired controller sets touchdown angle from an oscillator:

[
dot{phi}=omega,qquad
	heta_{td}=	heta_0+Asin(phi+phi_0)
]

This is a deliberately simple open-loop or weakly modulated reference. The oscillator frequency, amplitude and phase are explicit parameters. It is not a detailed neural or muscular model.

### Controller B — state-feedback touchdown control

A feedback controller adjusts touchdown angle using observed apex velocity error:

[
e_v=v^*-v_{x,apex}
]

[
	heta_{td}=operatorname{clip}(	heta_0+K_p e_v,	heta_{min},	heta_{max})
]

The observation model must state whether apex velocity is directly available, estimated with noise, or delayed. The controller must not silently read future state or hidden simulator variables.

### Controller C — receding-horizon optimisation (later comparison)

An MPC implementation may select touchdown angle by evaluating candidate actions over a finite prediction horizon and minimising a declared cost, for example:

[
J = w_v(v_x-v^*)^2+w_z(z-z^*)^2+w_u u^2+w_fPhi_{failure}
]

The prediction model, horizon, candidate/control parameterisation, constraints, update rate and computational budget must be declared. An MPC result is not comparable to the simpler controllers unless the information available to each controller is matched.

**Terminology correction:** SLIP is the mechanical plant/model; CPG and MPC are controller families. They are not three competing algorithms at the same conceptual level. Comparisons will hold the plant fixed and vary the controller.

## Experimental protocol

1. Choose and publish a baseline parameter set ((m,l_0,k,g)).
2. Initialise each controller from the same apex state and target speed.
3. Tune controllers on a training condition; freeze parameters before evaluation.
4. Run an unperturbed baseline and a fixed set of perturbations: initial-speed error, vertical impulse, ground-height change and parameter variation.
5. Repeat with controlled sensor noise and latency.
6. Repeat at successively smaller integration time steps.
7. Record failures as outcomes; do not discard unstable runs.

## Observables

- mean forward speed and speed error;
- stride period and stance duty factor;
- apex height and apex-state variability;
- touchdown angle and touchdown feasibility;
- perturbation recovery time;
- mechanical energy and work at the model boundary;
- failure rate across perturbations;
- wall-clock runtime and controller computation per step.

Energy reporting must distinguish conservative exchange between gravitational and elastic potential energy from net actuator work. The ideal passive SLIP plant has no metabolic model; “metabolic efficiency” is therefore out of scope.

## Verification and validation plan

**Verification**
- compare ballistic flight against the analytical projectile solution;
- compare static spring force and oscillation limits against analytical cases;
- test event transitions and unilateral contact invariants;
- demonstrate convergence as the integration time step decreases;
- check that controller-off trajectories reproduce the same plant dynamics.

**Validation**
- compare selected gait-level observables against a published SLIP benchmark or measured running data only where the mapping between model and target is defensible;
- do not claim animal-level validation from a point-mass model;
- document parameter calibration separately from independent validation.

## Acceptance gates

- [ ] Deterministic SLIP hybrid plant with explicit event handling.
- [ ] CPG and state-feedback controllers use the same plant and information budget.
- [ ] Baseline and perturbation suite is reproducible.
- [ ] Analytical flight and spring limits pass.
- [ ] Time-step convergence is reported.
- [ ] Metrics and energy boundary are documented.
- [ ] Controller comparison includes failures and computational cost.
- [ ] Interactive visualisation exposes model parameters and status, not merely a decorative animation.

## Further method references

The main locomotion page's algorithm guide provides the wider context for SLIP, CPGs, MPC, whole-body control, trajectory optimisation and contact-implicit methods. The SLIP experiment should remain a deliberately reduced-order benchmark, not a substitute for articulated multibody or musculoskeletal simulation.
