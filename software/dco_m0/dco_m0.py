#!/usr/bin/env python3
"""CX-DCO-M0: minimal relational developmental substrate (reference model).

This is a deliberately bounded Stage 1 research instrument. It implements a
small hybrid model with discrete entity states, continuous pairwise relationship
state, declared environmental opportunities/signals, and model-native resource
accounting. It is not a biological or physical model.
"""
from __future__ import annotations

from dataclasses import asdict, dataclass, field
import json
import math
import sys
from typing import Any, Iterable


MODEL_ID = "CX-DCO-M0"
MODEL_VERSION = "0.1.0"
VALID_STATES = {"quiescent", "active", "refractory"}


@dataclass(frozen=True)
class EntitySpec:
    id: str
    state: str = "quiescent"
    threshold: float = 0.5
    active_duration: float = 0.22
    refractory_duration: float = 0.12
    activation_cost: float = 0.1


@dataclass(frozen=True)
class RelationshipSpec:
    id: str
    source: str
    target: str
    weight: float = 0.72
    trace: float = 0.0
    kappa: float = 2.0
    eta: float = 0.8
    decay: float = 0.12


@dataclass(frozen=True)
class FormationOpportunity:
    id: str
    time: float
    source: str
    target: str
    initial_weight: float = 0.68
    cost: float = 0.2
    provenance: str = "declared_environment_opportunity"


@dataclass(frozen=True)
class EnvironmentalSignal:
    id: str
    target: str
    start: float
    end: float
    amplitude: float
    provenance: str = "declared_environment_signal"


@dataclass(frozen=True)
class Perturbation:
    id: str
    time: float
    action: str
    target_id: str
    provenance: str = "declared_environment_perturbation"


@dataclass(frozen=True)
class ModelConfig:
    condition: str = "M0-D"
    duration: float = 0.8
    step_size: float = 0.01
    update_mode: str = "asynchronous"  # asynchronous | synchronous
    event_order: str = "forward"       # forward | reverse (schedule sensitivity test)
    dynamic_topology: bool = True
    continuous_relationship_state: bool = True
    initial_resource: float = 5.0
    resource_inflow_rate: float = 0.1
    entities: tuple[EntitySpec, ...] = ()
    relationships: tuple[RelationshipSpec, ...] = ()
    opportunities: tuple[FormationOpportunity, ...] = ()
    signals: tuple[EnvironmentalSignal, ...] = ()
    perturbations: tuple[Perturbation, ...] = ()
    source_revision: str = "not_supplied"

    def validate(self) -> None:
        numeric_values = [self.duration, self.step_size, self.initial_resource,
                          self.resource_inflow_rate]
        if not all(math.isfinite(value) for value in numeric_values):
            raise ValueError("model timing and resource parameters must be finite")
        if self.duration <= 0 or self.step_size <= 0:
            raise ValueError("duration and step_size must be positive")
        if self.update_mode not in {"asynchronous", "synchronous"}:
            raise ValueError("update_mode must be asynchronous or synchronous")
        if self.event_order not in {"forward", "reverse"}:
            raise ValueError("event_order must be forward or reverse")
        if self.initial_resource < 0 or self.resource_inflow_rate < 0:
            raise ValueError("resource stock and inflow must be non-negative")
        ids = [e.id for e in self.entities]
        if not ids:
            raise ValueError("at least one computational entity is required")
        if len(ids) != len(set(ids)):
            raise ValueError("entity identifiers must be unique")
        if any(e.state not in VALID_STATES for e in self.entities):
            raise ValueError("unknown entity state")
        for entity in self.entities:
            values = [entity.threshold, entity.active_duration,
                      entity.refractory_duration, entity.activation_cost]
            if not all(math.isfinite(value) for value in values):
                raise ValueError(f"non-finite entity parameters: {entity.id}")
            if (entity.threshold < 0 or entity.active_duration <= 0
                    or entity.refractory_duration <= 0 or entity.activation_cost < 0):
                raise ValueError(f"invalid entity parameters: {entity.id}")
        known = set(ids)
        rel_ids = [r.id for r in self.relationships]
        if len(rel_ids) != len(set(rel_ids)):
            raise ValueError("relationship identifiers must be unique")
        for rel in self.relationships:
            if rel.source not in known or rel.target not in known or rel.source == rel.target:
                raise ValueError(f"invalid participants for relationship {rel.id}")
            values = [rel.weight, rel.trace, rel.kappa, rel.eta, rel.decay]
            if not all(math.isfinite(value) for value in values):
                raise ValueError(f"non-finite relationship parameters: {rel.id}")
            if not 0 <= rel.weight <= 1 or not 0 <= rel.trace <= 1:
                raise ValueError(f"relationship state outside [0, 1]: {rel.id}")
            if rel.kappa <= 0 or rel.eta <= 0 or rel.decay <= 0:
                raise ValueError(f"relationship rates must be positive: {rel.id}")
        opportunity_ids = [o.id for o in self.opportunities]
        if len(opportunity_ids) != len(set(opportunity_ids)) or set(opportunity_ids) & set(rel_ids):
            raise ValueError("formation opportunity identifiers must be unique and must not collide with relationships")
        for opportunity in self.opportunities:
            if opportunity.source not in known or opportunity.target not in known:
                raise ValueError(f"unknown participant in opportunity {opportunity.id}")
            values = [opportunity.time, opportunity.initial_weight, opportunity.cost]
            if not all(math.isfinite(value) for value in values):
                raise ValueError(f"non-finite formation opportunity: {opportunity.id}")
            if (opportunity.source == opportunity.target or opportunity.time < 0
                    or opportunity.time > self.duration):
                raise ValueError(f"invalid formation opportunity {opportunity.id}")
            if not 0 <= opportunity.initial_weight <= 1 or opportunity.cost < 0:
                raise ValueError(f"invalid opportunity parameters {opportunity.id}")
        signal_ids = [signal.id for signal in self.signals]
        perturbation_ids = [perturbation.id for perturbation in self.perturbations]
        if len(signal_ids) != len(set(signal_ids)) or len(perturbation_ids) != len(set(perturbation_ids)):
            raise ValueError("environment signal and perturbation identifiers must be unique")
        if set(signal_ids) & set(perturbation_ids):
            raise ValueError("environment event identifiers must not collide")
        for signal in self.signals:
            values = [signal.start, signal.end, signal.amplitude]
            if not all(math.isfinite(value) for value in values):
                raise ValueError(f"non-finite signal parameters: {signal.id}")
            if (signal.target not in known or signal.start < 0
                    or signal.end <= signal.start or signal.end > self.duration):
                raise ValueError(f"invalid signal {signal.id}")
        for perturbation in self.perturbations:
            if not math.isfinite(perturbation.time):
                raise ValueError(f"non-finite perturbation time: {perturbation.id}")
            if (perturbation.time < 0 or perturbation.time > self.duration
                    or perturbation.action not in {"remove_relationship", "reset_entity"}):
                raise ValueError(f"unsupported or out-of-range perturbation {perturbation.id}")
            if perturbation.action == "reset_entity" and perturbation.target_id not in known:
                raise ValueError(f"unknown entity for perturbation {perturbation.id}")
            if (perturbation.action == "remove_relationship"
                    and perturbation.target_id not in set(rel_ids) | set(opportunity_ids)):
                raise ValueError(f"unknown relationship for perturbation {perturbation.id}")


@dataclass
class Entity:
    spec: EntitySpec
    state: str
    state_since: float = 0.0


@dataclass
class Relationship:
    spec: RelationshipSpec
    weight: float
    trace: float
    created_at: float
    provenance: str
    lifecycle: str = "active"


@dataclass
class ResourceAccount:
    """One explicitly shared model-native budget for the M0 fixture."""
    initial: float
    stock: float
    inflow_rate: float
    cumulative_inflow: float = 0.0
    total_debits: float = 0.0
    ledger: list[dict[str, Any]] = field(default_factory=list)

    def advance(self, dt: float) -> None:
        amount = self.inflow_rate * dt
        self.stock += amount
        self.cumulative_inflow += amount

    def debit(self, amount: float, *, time: float, operation: str,
              provenance: str) -> bool:
        if amount < 0:
            raise ValueError("debit amount cannot be negative")
        # Atomic reservation: no mutation occurs on failure.
        if self.stock + 1e-12 < amount:
            self.ledger.append({"time": time, "operation": operation,
                                "amount": amount, "accepted": False,
                                "provenance": provenance})
            return False
        self.stock -= amount
        self.total_debits += amount
        self.ledger.append({"time": time, "operation": operation,
                            "amount": amount, "accepted": True,
                            "provenance": provenance})
        return True

    @property
    def balance_residual(self) -> float:
        return self.stock - (self.initial + self.cumulative_inflow - self.total_debits)


class DCOM0:
    """Deterministic reference implementation of the CX-DCO-M0 contract."""

    EPS = 1e-10

    def __init__(self, config: ModelConfig):
        config.validate()
        self.config = config
        self.time = 0.0
        self.entities = {spec.id: Entity(spec, spec.state) for spec in config.entities}
        self.relationships: dict[str, Relationship] = {}
        self.account = ResourceAccount(config.initial_resource, config.initial_resource,
                                       config.resource_inflow_rate)
        self.events: list[dict[str, Any]] = []
        self.observations: list[dict[str, Any]] = []
        self.active_signals: dict[str, EnvironmentalSignal] = {}
        self.signal_cause: dict[str, str] = {}
        self.entity_state_cause: dict[str, str] = {}
        self.relationship_cause: dict[str, str] = {}
        self._known_event_ids: set[str] = set()
        self._event_seq = 0
        self._external_queue: list[tuple[float, int, str, Any]] = []
        self._queue_external_events()
        for spec in config.relationships:
            self.relationships[spec.id] = Relationship(
                spec, spec.weight, spec.trace, 0.0, "initial_configuration")
        initial_event = self._record("initial_configuration", provenance="declared_initial_state",
                                     details={"entity_ids": list(self.entities),
                                              "relationship_ids": list(self.relationships),
                                              "shared_resource_account": "shared-world-budget"})
        for relationship_id in self.relationships:
            self.relationship_cause[relationship_id] = initial_event
        for entity in self.entities.values():
            # The initial event establishes the initial state of every entity,
            # including quiescent entities whose state may gate later events.
            self.entity_state_cause[entity.spec.id] = initial_event

    def _queue(self, at: float, kind: str, payload: Any) -> None:
        if at <= self.config.duration + self.EPS:
            self._external_queue.append((max(0.0, at), self._event_seq, kind, payload))
            self._event_seq += 1

    def _queue_external_events(self) -> None:
        # The insertion order is part of the declared deterministic fixture.
        for opportunity in self.config.opportunities:
            self._queue(opportunity.time, "formation_opportunity", opportunity)
        for signal in self.config.signals:
            self._queue(signal.start, "signal_on", signal)
            self._queue(signal.end, "signal_off", signal)
        for perturbation in self.config.perturbations:
            self._queue(perturbation.time, "perturbation", perturbation)
        self._external_queue.sort(key=lambda item: (item[0], item[1]))

    def _record(self, kind: str, *, entity: str | None = None,
                relationship: str | None = None, parents: Iterable[str] = (),
                provenance: str = "model_transition", details: dict[str, Any] | None = None) -> str:
        parent_ids = list(parents)
        unknown_parents = [parent for parent in parent_ids
                           if parent not in self._known_event_ids]
        if unknown_parents:
            raise ValueError(f"causal parents must reference prior events: {unknown_parents}")
        sequence = len(self.events)
        event_id = f"evt-{sequence:06d}"
        self.events.append({
            "event_id": event_id, "sequence": sequence,
            "time": round(self.time, 12), "kind": kind,
            "entity": entity, "relationship": relationship,
            "causal_parents": parent_ids, "provenance": provenance,
            "details": details or {},
        })
        self._known_event_ids.add(event_id)
        return event_id

    def _process_external_events(self) -> None:
        while self._external_queue and self._external_queue[0][0] <= self.time + self.EPS:
            _, _, kind, payload = self._external_queue.pop(0)
            if kind == "formation_opportunity":
                opportunity_event = self._record(
                    "environment_formation_opportunity",
                    provenance=payload.provenance,
                    details={"opportunity_id": payload.id,
                             "source": payload.source, "target": payload.target,
                             "read_footprint": [f"entity:{payload.source}",
                                                f"entity:{payload.target}"],
                             "write_footprint": [f"opportunity:{payload.id}"]})
                self._form_relationship(payload, opportunity_event)
            elif kind == "signal_on":
                self.active_signals[payload.id] = payload
                event_id = self._record("environment_signal_on", entity=payload.target,
                                        provenance=payload.provenance,
                                        details={"signal_id": payload.id,
                                                 "amplitude": payload.amplitude,
                                                 "read_footprint": [f"signal:{payload.id}"],
                                                 "write_footprint": [f"signal:{payload.id}"]})
                self.signal_cause[payload.id] = event_id
            elif kind == "signal_off":
                self.active_signals.pop(payload.id, None)
                parent = self.signal_cause.pop(payload.id, None)
                self._record("environment_signal_off", entity=payload.target,
                             parents=[parent] if parent else (),
                             provenance=payload.provenance,
                             details={"signal_id": payload.id,
                                      "read_footprint": [f"signal:{payload.id}"],
                                      "write_footprint": [f"signal:{payload.id}"]})
            elif kind == "perturbation":
                perturbation_event = self._record(
                    "environment_perturbation",
                    provenance=payload.provenance,
                    details={"perturbation_id": payload.id,
                             "action": payload.action,
                             "target_id": payload.target_id,
                             "read_footprint": [
                                 f"relationship:{payload.target_id}"
                                 if payload.action == "remove_relationship"
                                 else f"entity-state:{payload.target_id}"],
                             "write_footprint": [f"perturbation:{payload.id}"]})
                self._apply_perturbation(payload, perturbation_event)

    def _form_relationship(self, opportunity: FormationOpportunity,
                           opportunity_event: str) -> None:
        if not self.config.dynamic_topology:
            self._record("formation_opportunity_rejected_by_condition",
                         parents=[opportunity_event], provenance=opportunity.provenance,
                         details={"opportunity_id": opportunity.id,
                                  "reason": "topology_is_fixed"})
            return
        if any(r.spec.source == opportunity.source and r.spec.target == opportunity.target
               for r in self.relationships.values()):
            self._record("formation_opportunity_rejected",
                         parents=[opportunity_event], provenance=opportunity.provenance,
                         details={"opportunity_id": opportunity.id,
                                  "reason": "relationship_already_exists"})
            return
        if opportunity.cost > self.account.stock + self.EPS:
            accepted = self.account.debit(opportunity.cost, time=self.time,
                                          operation="relationship_formation",
                                          provenance=opportunity.id)
            assert not accepted
            self._record("relationship_formation_blocked", parents=[opportunity_event],
                         provenance=opportunity.provenance,
                         details={"opportunity_id": opportunity.id,
                                  "read_footprint": ["account:shared-world-budget"],
                                  "reason": "insufficient_resource"})
            return
        accepted = self.account.debit(opportunity.cost, time=self.time,
                                      operation="relationship_formation",
                                      provenance=opportunity.id)
        if not accepted:
            self._record("relationship_formation_blocked", parents=[opportunity_event],
                         provenance=opportunity.provenance,
                         details={"opportunity_id": opportunity.id,
                                  "read_footprint": ["account:shared-world-budget"],
                                  "reason": "insufficient_resource"})
            return
        spec = RelationshipSpec(opportunity.id, opportunity.source, opportunity.target,
                                weight=opportunity.initial_weight)
        self.relationships[spec.id] = Relationship(
            spec, spec.weight, spec.trace, self.time, opportunity.provenance)
        formation_event = self._record("relationship_formed", relationship=spec.id,
                     parents=[opportunity_event],
                     provenance=opportunity.provenance,
                     details={"opportunity_id": opportunity.id,
                              "source": spec.source, "target": spec.target,
                              "resource_cost": opportunity.cost,
                              "read_footprint": [f"entity:{spec.source}",
                                                 f"entity:{spec.target}",
                                                 "account:shared-world-budget"],
                              "write_footprint": [f"relationship:{spec.id}",
                                                  "account:shared-world-budget"]})
        self.relationship_cause[spec.id] = formation_event

    def _apply_perturbation(self, perturbation: Perturbation,
                            perturbation_event: str) -> None:
        if perturbation.action == "remove_relationship":
            removed = self.relationships.pop(perturbation.target_id, None)
            relationship_parent = self.relationship_cause.pop(perturbation.target_id, None)
            parents = [perturbation_event]
            if relationship_parent:
                parents.append(relationship_parent)
            self._record("relationship_removed" if removed else "perturbation_noop",
                         relationship=perturbation.target_id,
                         parents=parents, provenance=perturbation.provenance,
                         details={"action": perturbation.action,
                                  "read_footprint": [f"relationship:{perturbation.target_id}"],
                                  "write_footprint": [f"relationship:{perturbation.target_id}"],
                                  "reason": None if removed else "relationship_not_present"})
        elif perturbation.action == "reset_entity":
            entity = self.entities.get(perturbation.target_id)
            if entity is None:
                self._record("perturbation_noop", parents=[perturbation_event],
                             provenance=perturbation.provenance,
                             details={"action": perturbation.action,
                                      "reason": "entity_not_present"})
                return
            previous = entity.state
            entity.state = "quiescent"
            entity.state_since = self.time
            previous_cause = self.entity_state_cause.get(entity.spec.id)
            parents = [perturbation_event]
            if previous_cause:
                parents.append(previous_cause)
            event_id = self._record("entity_perturbed", entity=entity.spec.id,
                                    parents=parents, provenance=perturbation.provenance,
                                    details={"previous_state": previous, "new_state": "quiescent",
                                             "read_footprint": [f"state:{entity.spec.id}"],
                                             "write_footprint": [f"state:{entity.spec.id}"]})
            self.entity_state_cause[entity.spec.id] = event_id

    def _environmental_drive(self, entity_id: str) -> float:
        return sum(signal.amplitude for signal in self.active_signals.values()
                   if signal.target == entity_id)

    def _incoming_drive(self, entity_id: str) -> tuple[float, list[str], list[str]]:
        total = self._environmental_drive(entity_id)
        parents: list[str] = []
        read_footprint = [f"entity-state:{entity_id}"]
        for signal in self.active_signals.values():
            if signal.target == entity_id:
                signal_cause = self.signal_cause.get(signal.id)
                if signal_cause:
                    parents.append(signal_cause)
                read_footprint.append(f"signal:{signal.id}")
        for rel in self.relationships.values():
            if rel.lifecycle == "active" and rel.spec.target == entity_id:
                source = self.entities[rel.spec.source]
                read_footprint.extend([f"relationship:{rel.spec.id}",
                                       f"entity-state:{source.spec.id}"])
                relationship_cause = self.relationship_cause.get(rel.spec.id)
                source_cause = self.entity_state_cause.get(source.spec.id)
                target_cause = self.entity_state_cause.get(entity_id)
                if relationship_cause:
                    parents.append(relationship_cause)
                if source_cause:
                    parents.append(source_cause)
                if target_cause:
                    parents.append(target_cause)
                if source.state == "active":
                    total += rel.weight
        return total, list(dict.fromkeys(parents)), read_footprint

    def _candidate_entities(self) -> list[Entity]:
        candidates = list(self.entities.values())
        if self.config.event_order == "reverse":
            candidates.reverse()
        return candidates

    def _activate(self, entity: Entity, drive: float, parents: list[str],
                  read_footprint: list[str]) -> bool:
        cost = entity.spec.activation_cost
        if not self.account.debit(cost, time=self.time, operation="entity_activation",
                                  provenance=entity.spec.id):
            self._record("entity_activation_blocked", entity=entity.spec.id,
                         parents=parents,
                         details={"reason": "insufficient_resource",
                                  "required": cost,
                                  "read_footprint": [*read_footprint,
                                                     "account:shared-world-budget"]})
            return False
        entity.state = "active"
        entity.state_since = self.time
        event_id = self._record("entity_activated", entity=entity.spec.id,
                                parents=parents,
                                details={"incoming_drive": drive, "resource_cost": cost,
                                         "read_footprint": [*read_footprint,
                                                            "account:shared-world-budget"],
                                         "write_footprint": [f"state:{entity.spec.id}",
                                                             "account:shared-world-budget"]})
        self.entity_state_cause[entity.spec.id] = event_id
        return True

    def _process_due_state_transitions(self) -> None:
        due = []
        for entity in self._candidate_entities():
            if entity.state == "active" and self.time + self.EPS >= entity.state_since + entity.spec.active_duration:
                due.append((entity, "refractory"))
            elif entity.state == "refractory" and self.time + self.EPS >= entity.state_since + entity.spec.refractory_duration:
                due.append((entity, "quiescent"))
        if self.config.update_mode == "synchronous":
            # One synchronous sweep: all due transitions read the same pre-sweep state.
            for entity, new_state in due:
                old_state = entity.state
                parent = self.entity_state_cause.get(entity.spec.id)
                entity.state = new_state
                entity.state_since = self.time
                event_id = self._record("entity_state_transition", entity=entity.spec.id,
                                        parents=[parent] if parent else (),
                                        details={"from": old_state, "to": new_state,
                                                 "timer_guard": True,
                                                 "read_footprint": [f"state:{entity.spec.id}"],
                                                 "write_footprint": [f"state:{entity.spec.id}"]})
                self.entity_state_cause[entity.spec.id] = event_id
            return
        # Asynchronous local transitions are applied one at a time.
        for entity, new_state in due:
            old_state = entity.state
            parent = self.entity_state_cause.get(entity.spec.id)
            entity.state = new_state
            entity.state_since = self.time
            event_id = self._record("entity_state_transition", entity=entity.spec.id,
                                    parents=[parent] if parent else (),
                                    details={"from": old_state, "to": new_state,
                                             "timer_guard": True,
                                             "read_footprint": [f"state:{entity.spec.id}"],
                                             "write_footprint": [f"state:{entity.spec.id}"]})
            self.entity_state_cause[entity.spec.id] = event_id

    def _process_activation_guards(self) -> None:
        if self.config.update_mode == "synchronous":
            eligible = []
            for entity in self._candidate_entities():
                if entity.state != "quiescent":
                    continue
                drive, parents, read_footprint = self._incoming_drive(entity.spec.id)
                if (drive + self.EPS >= entity.spec.threshold
                        and self.account.stock + self.EPS >= entity.spec.activation_cost):
                    eligible.append((entity, drive, parents, read_footprint))
            # All guards are evaluated before the synchronous activation sweep.
            for entity, drive, parents, read_footprint in eligible:
                self._activate(entity, drive, parents, read_footprint)
            return

        # A single local event fires, then guards are recomputed. Newly enabled
        # events can therefore occur at the same model time without a global tick.
        while True:
            selected = None
            for entity in self._candidate_entities():
                if entity.state != "quiescent":
                    continue
                drive, parents, read_footprint = self._incoming_drive(entity.spec.id)
                if (drive + self.EPS >= entity.spec.threshold
                        and self.account.stock + self.EPS >= entity.spec.activation_cost):
                    selected = (entity, drive, parents, read_footprint)
                    break
            if selected is None:
                return
            entity, drive, parents, read_footprint = selected
            if not self._activate(entity, drive, parents, read_footprint):
                return

    def _integrate_relationship(self, relationship: Relationship, dt: float) -> None:
        h0, w0 = relationship.trace, relationship.weight
        # Classical fourth-order Runge-Kutta. Entity states are constant between
        # event boundaries, so the relationship drive is constant for this step.
        def deriv(h: float, w: float) -> tuple[float, float]:
            source = self.entities[relationship.spec.source]
            target = self.entities[relationship.spec.target]
            joint = 1.0 if source.state == "active" and target.state == "active" else 0.0
            return (relationship.spec.kappa * (joint - h),
                    relationship.spec.eta * h * (1.0 - w) - relationship.spec.decay * w)
        k1h, k1w = deriv(h0, w0)
        k2h, k2w = deriv(h0 + 0.5 * dt * k1h, w0 + 0.5 * dt * k1w)
        k3h, k3w = deriv(h0 + 0.5 * dt * k2h, w0 + 0.5 * dt * k2w)
        k4h, k4w = deriv(h0 + dt * k3h, w0 + dt * k3w)
        relationship.trace = min(1.0, max(0.0, h0 + dt * (k1h + 2*k2h + 2*k3h + k4h) / 6.0))
        relationship.weight = min(1.0, max(0.0, w0 + dt * (k1w + 2*k2w + 2*k3w + k4w) / 6.0))

    def _integrate(self, dt: float) -> None:
        if self.config.continuous_relationship_state:
            for relationship in self.relationships.values():
                if relationship.lifecycle == "active":
                    self._integrate_relationship(relationship, dt)
        self.account.advance(dt)

    def _next_boundary(self) -> float:
        candidates = [self.config.duration, self.time + self.config.step_size]
        if self._external_queue:
            candidates.append(self._external_queue[0][0])
        for entity in self.entities.values():
            if entity.state == "active":
                candidates.append(entity.state_since + entity.spec.active_duration)
            elif entity.state == "refractory":
                candidates.append(entity.state_since + entity.spec.refractory_duration)
        future = [x for x in candidates if x > self.time + self.EPS]
        return min(future) if future else self.config.duration

    def _observe(self) -> None:
        undirected: dict[str, set[str]] = {key: set() for key in self.entities}
        for rel in self.relationships.values():
            undirected[rel.spec.source].add(rel.spec.target)
            undirected[rel.spec.target].add(rel.spec.source)
        components = 0
        unseen = set(self.entities)
        while unseen:
            components += 1
            stack = [unseen.pop()]
            while stack:
                node = stack.pop()
                for nxt in undirected[node] & unseen:
                    unseen.remove(nxt)
                    stack.append(nxt)
        self.observations.append({
            "time": round(self.time, 12),
            "entity_states": {key: value.state for key, value in self.entities.items()},
            "relationships": {key: {"source": rel.spec.source, "target": rel.spec.target,
                                    "weight": round(rel.weight, 12),
                                    "trace": round(rel.trace, 12)}
                              for key, rel in self.relationships.items()},
            "connected_components": components,
            "resource_stock": round(self.account.stock, 12),
        })

    def run(self) -> dict[str, Any]:
        self._process_external_events()
        self._process_due_state_transitions()
        self._process_activation_guards()
        self._observe()
        while self.time < self.config.duration - self.EPS:
            boundary = self._next_boundary()
            dt = boundary - self.time
            if dt <= self.EPS:
                # Defensive guard against a stale due-event boundary.
                self.time = boundary
                self._process_external_events()
                self._process_due_state_transitions()
                self._process_activation_guards()
                continue
            self._integrate(dt)
            self.time = boundary
            self._process_external_events()
            self._process_due_state_transitions()
            self._process_activation_guards()
            self._observe()
        return self.run_record()

    def run_record(self) -> dict[str, Any]:
        formed = [event for event in self.events if event["kind"] == "relationship_formed"]
        activated = [event for event in self.events if event["kind"] == "entity_activated"]
        transitions = [event for event in self.events if event["kind"] == "entity_state_transition"]
        return {
            "model_id": MODEL_ID,
            "model_version": MODEL_VERSION,
            "source_revision": self.config.source_revision,
            "runtime": {"python_version": sys.version.split()[0]},
            "condition": self.config.condition,
            "parameters": {
                "duration": self.config.duration,
                "step_size": self.config.step_size,
                "integrator": "classical_rk4_fixed_step_between_events",
                "guard_evaluation_tolerance": self.EPS,
                "adaptive_solver_tolerances": None,
                "update_mode": self.config.update_mode,
                "event_order": self.config.event_order,
                "dynamic_topology": self.config.dynamic_topology,
                "continuous_relationship_state": self.config.continuous_relationship_state,
                "resource_kind": "model_native_budget_unit",
                "resource_account": "shared-world-budget",
                "relationship_maintenance_cost_rate": 0.0,
                "active_state_maintenance_cost_rate": 0.0,
                "relationship_dissolution_cost": 0.0,
                "stochasticity": "none; deterministic fixture",
                "random_seed": None,
                "event_queue": "time-ordered declared exogenous events plus local guard events",
            },
            "environment": {
                "type": "declared_abstract_test_fixture",
                "opportunities": [asdict(x) for x in self.config.opportunities],
                "signals": [asdict(x) for x in self.config.signals],
                "perturbations": [asdict(x) for x in self.config.perturbations],
            },
            "initial_conditions": {
                "entities": [asdict(x) for x in self.config.entities],
                "relationships": [asdict(x) for x in self.config.relationships],
            },
            "measurements": {
                "entity_count": len(self.entities),
                "relationship_count_final": len(self.relationships),
                "relationships_formed": len(formed),
                "entities_activated": len(activated),
                "entity_state_transitions": len(transitions),
                "connected_components_final": self.observations[-1]["connected_components"],
                "resource_balance_residual": self.account.balance_residual,
                "mean_relationship_weight": (sum(r.weight for r in self.relationships.values()) /
                                              len(self.relationships) if self.relationships else 0.0),
            },
            "resource_ledger": {
                "initial_stock": self.account.initial,
                "inflow_rate": self.account.inflow_rate,
                "cumulative_inflow": self.account.cumulative_inflow,
                "accepted_debits": self.account.total_debits,
                "final_stock": self.account.stock,
                "balance_residual": self.account.balance_residual,
                "entries": list(self.account.ledger),
            },
            "event_history": list(self.events),
            "observations": list(self.observations),
            "limitations": [
                "abstract test fixture; not a specified xenomorphic world",
                "model-native resource units; no physical energy mapping",
                "pairwise relationships only; higher-order interactions are out of scope",
                "guard evaluation is resolved at declared integration boundaries",
                "fixed-step RK4; convergence must be checked by step refinement",
                "no claim of life, cognition, agency or consciousness",
            ],
        }


def reference_config(condition: str = "M0-D", *, step_size: float = 0.01,
                     event_order: str = "forward", initial_resource: float = 5.0,
                     include_opportunity: bool = True,
                     include_perturbation: bool = True) -> ModelConfig:
    """Return the matched reference fixture for conditions M0-A through M0-F."""
    if condition not in {"M0-A", "M0-B", "M0-C", "M0-D", "M0-E", "M0-F"}:
        raise ValueError(f"unknown condition: {condition}")
    fixed = condition in {"M0-A", "M0-B"}
    static_relationship = condition in {"M0-A", "M0-C"}
    sync = condition == "M0-E"
    opportunities = ((FormationOpportunity("opp-b-c", 0.12, "b", "c"),)
                    if include_opportunity else ())
    perturbations = ((Perturbation("perturb-c", 0.42,
                                    "reset_entity", "c"),)
                     if include_perturbation else ())
    return ModelConfig(
        condition=condition,
        duration=0.8,
        step_size=step_size,
        update_mode="synchronous" if sync else "asynchronous",
        event_order=event_order,
        dynamic_topology=not fixed,
        continuous_relationship_state=not static_relationship,
        initial_resource=initial_resource,
        resource_inflow_rate=0.1,
        entities=(EntitySpec("a"), EntitySpec("b"), EntitySpec("c")),
        relationships=(RelationshipSpec("r-a-b", "a", "b", weight=0.72),),
        opportunities=opportunities,
        signals=(EnvironmentalSignal("signal-a", "a", 0.0, 0.28, 1.0),),
        perturbations=perturbations,
    )


def run_matrix(*, step_size: float = 0.01) -> dict[str, dict[str, Any]]:
    return {condition: DCOM0(reference_config(condition, step_size=step_size)).run()
            for condition in ("M0-A", "M0-B", "M0-C", "M0-D", "M0-E", "M0-F")}


def replace_source_revision(config: ModelConfig, source_revision: str) -> ModelConfig:
    """Return the config with a provenance revision without mutating it."""
    from dataclasses import replace
    return replace(config, source_revision=source_revision)


def main() -> int:
    import argparse
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--condition", choices=["M0-A", "M0-B", "M0-C", "M0-D", "M0-E", "M0-F", "matrix"],
                        default="M0-D")
    parser.add_argument("--step-size", type=float, default=0.01)
    parser.add_argument("--event-order", choices=["forward", "reverse"], default="forward")
    parser.add_argument("--output", help="write the complete reproducible run record to this JSON path")
    parser.add_argument("--source-revision", default="not_supplied",
                        help="repository commit or source revision to embed in the run record")
    args = parser.parse_args()
    if args.condition == "matrix":
        result = run_matrix(step_size=args.step_size)
        for record in result.values():
            record["source_revision"] = args.source_revision
    else:
        config = replace_source_revision(reference_config(args.condition, step_size=args.step_size,
                                                           event_order=args.event_order),
                                         args.source_revision)
        result = DCOM0(config).run()
    rendered = json.dumps(result, indent=2, sort_keys=True)
    if args.output:
        with open(args.output, "w", encoding="utf-8") as stream:
            stream.write(rendered + "\n")
    else:
        print(rendered)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
