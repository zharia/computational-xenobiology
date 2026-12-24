#!/usr/bin/env python3
"""Executable portability checks for graph-rewrite and cellular-automaton worlds."""
from dataclasses import dataclass, field


@dataclass
class GraphAgent:
    identity: str
    nodes: tuple
    edges: set
    features: tuple
    parent: str | None = None


class GraphRewriteWorld:
    """World-native entities are graph motifs; changes occur by guarded rewrites."""
    def __init__(self):
        self.pool = 12
        self.agents = {}
        for identity, trait in (("g-a", 1), ("g-b", 0)):
            nodes = (identity + ":a", identity + ":b", identity + ":c")
            edges = {(nodes[0], nodes[1]), (nodes[1], nodes[2])}
            self.agents[identity] = GraphAgent(identity, nodes, edges, (trait, 0))

    def boundary(self, identity):
        return set(self.agents[identity].nodes)

    def disturb(self, identity):
        agent = self.agents[identity]
        agent.edges.remove((agent.nodes[0], agent.nodes[1]))

    def local_rewrite_maintenance(self, identity):
        agent = self.agents[identity]
        required = {(agent.nodes[0], agent.nodes[1]), (agent.nodes[1], agent.nodes[2])}
        missing = required - agent.edges
        if missing and self.pool:
            agent.edges.update(missing)
            self.pool -= len(missing)
        return not (required - agent.edges)

    def guarded_reproduction(self, identity, mutate_neutral=False):
        parent = self.agents[identity]
        if parent.features[0] != 1 or self.pool < 2:
            return None
        self.pool -= 2
        child_id = identity + "-d" + str(sum(a.parent == identity for a in self.agents.values()) + 1)
        nodes = (child_id + ":a", child_id + ":b", child_id + ":c")
        edges = {(nodes[0], nodes[1]), (nodes[1], nodes[2])}
        features = (parent.features[0], parent.features[1] ^ int(mutate_neutral))
        self.agents[child_id] = GraphAgent(child_id, nodes, edges, features, identity)
        return child_id

    def connect_collective(self, left, right):
        # A declared interface edge couples two motifs without merging their identities.
        self.agents[left].edges.add(("interface", self.agents[right].nodes[0]))
        return ("interface", self.agents[right].nodes[0])


@dataclass
class CAPattern:
    identity: str
    cells: tuple
    features: tuple
    parent: str | None = None


class CellularAutomatonWorld:
    """World-native entities are lattice sites and fields; updates are local and synchronous."""
    def __init__(self):
        self.field = {x: 1 for x in range(0, 40)}
        self.patterns = {}
        self.lattice = set()
        self.interactions = set()
        for identity, origin, trait in (("c-a", 0, 1), ("c-b", 3, 0)):
            cells = (origin, origin + 1, origin + 2)
            self.patterns[identity] = CAPattern(identity, cells, (trait, 0))
            self.lattice.update(cells)

    def boundary(self, identity):
        return set(self.patterns[identity].cells)

    def disturb(self, identity):
        self.lattice.remove(self.patterns[identity].cells[0])

    def synchronous_local_update_maintenance(self, identity):
        pattern = self.patterns[identity]
        missing = [cell for cell in pattern.cells if cell not in self.lattice]
        # Compute eligible updates from the current snapshot, then apply them together.
        additions = [cell for cell in missing if self.field.get(cell, 0) > 0]
        for cell in additions:
            self.field[cell] -= 1
        self.lattice.update(additions)
        return all(cell in self.lattice for cell in pattern.cells)

    def local_rule_reproduction(self, identity, destination, mutate_neutral=False):
        parent = self.patterns[identity]
        target = tuple(destination + offset for offset in range(len(parent.cells)))
        available = sum(self.field.get(cell, 0) for cell in target)
        if parent.features[0] != 1 or available < 2:
            return None
        # Local field threshold gates the update; the field is consumed at the target sites.
        remaining = 2
        for cell in target:
            take = min(self.field.get(cell, 0), remaining)
            self.field[cell] -= take
            remaining -= take
            if remaining == 0:
                break
        child_id = identity + "-d" + str(sum(p.parent == identity for p in self.patterns.values()) + 1)
        features = (parent.features[0], parent.features[1] ^ int(mutate_neutral))
        self.patterns[child_id] = CAPattern(child_id, target, features, identity)
        self.lattice.update(target)
        return child_id

    def connect_collective(self, left, right):
        a, b = self.patterns[left], self.patterns[right]
        coupled = any(abs(x - y) <= 1 for x in a.cells for y in b.cells)
        if coupled:
            self.interactions.add((left, right))
        return coupled


def check_world(name, world, a, b, reproduce, connect):
    original_identity = a
    before_resource = world.pool if isinstance(world, GraphRewriteWorld) else sum(world.field.values())
    world.disturb(a)
    assert world.local_rewrite_maintenance(a) if isinstance(world, GraphRewriteWorld) else world.synchronous_local_update_maintenance(a)
    assert a in world.agents if isinstance(world, GraphRewriteWorld) else a in world.patterns
    after_resource = world.pool if isinstance(world, GraphRewriteWorld) else sum(world.field.values())
    assert after_resource < before_resource, name + ": maintenance did not consume its declared resource"
    boundary = world.boundary(a)
    assert len(boundary) == 3, name + ": boundary/membership was not preserved"
    child1 = reproduce(a, False)
    child2 = reproduce(a, True)
    blocked = reproduce(b, False)
    assert child1 and child2 and blocked is None, name + ": guarded successor production failed"
    agents = world.agents if isinstance(world, GraphRewriteWorld) else world.patterns
    parent = agents[a]
    offspring = [agents[child1], agents[child2]]
    assert all(child.parent == a and child.features[0] == parent.features[0] for child in offspring)
    assert offspring[0].features[1] != offspring[1].features[1], name + ": inherited variation was not expressed"
    initial_frequency = 1 / 2
    final_frequency = sum(agent.features[0] for agent in agents.values()) / len(agents)
    assert final_frequency > initial_frequency, name + ": differential propagation did not shift trait frequency"
    assert connect(a, b), name + ": collective coupling was not represented"
    assert original_identity == parent.identity
    return {"entities": len(agents), "trait_frequency_before": initial_frequency,
            "trait_frequency_after": final_frequency, "offspring": [child1, child2]}


def main():
    graph = GraphRewriteWorld()
    graph_result = check_world(
        "graph-rewrite", graph, "g-a", "g-b",
        lambda parent, mutate: graph.guarded_reproduction(parent, mutate),
        graph.connect_collective)
    ca = CellularAutomatonWorld()
    destinations = iter((12, 18))
    ca_result = check_world(
        "cellular-automaton", ca, "c-a", "c-b",
        lambda parent, mutate: (None if ca.patterns[parent].features[0] != 1 else ca.local_rule_reproduction(parent, next(destinations), mutate)),
        ca.connect_collective)
    assert graph_result["trait_frequency_after"] == ca_result["trait_frequency_after"]
    print("Executable substrate checks passed.")
    print("Graph rewrite:", graph_result)
    print("Cellular automaton:", ca_result)
    print("Shared invariants: identity, boundary, resource-dependent maintenance, "
          "guarded reproduction, heredity, variation, differential propagation and collective coupling.")


if __name__ == "__main__":
    main()
