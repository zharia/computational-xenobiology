#!/usr/bin/env python3
"""Scaling and numerical-refinement checks for CX-DCO-M0 (stdlib only)."""
from __future__ import annotations

import sys
import unittest
from dataclasses import replace
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "software"))

from dco_m0 import (  # noqa: E402
    DCOM0,
    EntitySpec,
    EnvironmentalSignal,
    FormationOpportunity,
    RelationshipSpec,
    reference_config,
)


class DCOM0ScalingTests(unittest.TestCase):
    def test_population_sizes_three_six_and_twelve(self):
        base = reference_config("M0-D")
        for size in (3, 6, 12):
            with self.subTest(entity_count=size):
                entities = tuple(EntitySpec(f"e{i}") for i in range(size))
                relationships = (RelationshipSpec("r-0-1", "e0", "e1", weight=0.72),)
                opportunities = tuple(
                    FormationOpportunity(f"opp-{i}-{i + 1}", 0.12, f"e{i}", f"e{i + 1}")
                    for i in range(1, size - 1)
                )
                signals = tuple(
                    EnvironmentalSignal(f"signal-{i}", f"e{i}", 0.0, 0.10, 1.0)
                    for i in range(size)
                )
                config = replace(
                    base,
                    entities=entities,
                    relationships=relationships,
                    opportunities=opportunities,
                    signals=signals,
                    perturbations=(),
                )
                result = DCOM0(config).run()
                metrics = result["measurements"]
                self.assertEqual(metrics["entity_count"], size)
                self.assertEqual(metrics["relationships_formed"], size - 2)
                self.assertEqual(metrics["relationship_count_final"], size - 1)
                self.assertEqual(metrics["entities_activated"], size)
                self.assertAlmostEqual(result["resource_ledger"]["balance_residual"], 0.0, places=9)

    def test_rk4_refinement_converges_over_successive_step_halvings(self):
        results = {}
        for step in (0.04, 0.02, 0.01, 0.005):
            record = DCOM0(reference_config("M0-D", step_size=step)).run()
            results[step] = record["observations"][-1]["relationships"]["r-a-b"]
        pairs = ((0.04, 0.02), (0.02, 0.01), (0.01, 0.005))
        weight_errors = [abs(results[a]["weight"] - results[b]["weight"]) for a, b in pairs]
        trace_errors = [abs(results[a]["trace"] - results[b]["trace"]) for a, b in pairs]
        self.assertLess(weight_errors[1], weight_errors[0])
        self.assertLess(weight_errors[2], weight_errors[1])
        self.assertLess(trace_errors[1], trace_errors[0])
        self.assertLess(trace_errors[2], trace_errors[1])

    def test_synchronous_and_asynchronous_cascade_timing_differs(self):
        synchronous = DCOM0(reference_config("M0-E")).run()
        asynchronous = DCOM0(reference_config("M0-F")).run()
        sync_time = next(
            event["time"] for event in synchronous["event_history"]
            if event["kind"] == "entity_activated" and event["entity"] == "b"
        )
        async_time = next(
            event["time"] for event in asynchronous["event_history"]
            if event["kind"] == "entity_activated" and event["entity"] == "b"
        )
        self.assertGreater(sync_time, async_time)


if __name__ == "__main__":
    unittest.main(verbosity=2)
