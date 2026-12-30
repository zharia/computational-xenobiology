#!/usr/bin/env python3
"""Contract tests for the CX-DCO-M0 reference implementation (stdlib only)."""
from __future__ import annotations

import sys
import unittest
from dataclasses import replace
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "software"))

from dco_m0 import DCOM0, EnvironmentalSignal, reference_config, run_matrix  # noqa: E402


class DCOM0Tests(unittest.TestCase):
    def test_all_six_conditions_execute_and_are_labelled(self):
        results = run_matrix()
        self.assertEqual(set(results), {"M0-A", "M0-B", "M0-C", "M0-D", "M0-E", "M0-F"})
        for condition, record in results.items():
            self.assertEqual(record["condition"], condition)
            self.assertAlmostEqual(record["resource_ledger"]["balance_residual"], 0.0, places=9)

    def test_no_hidden_all_pairs_formation(self):
        result = DCOM0(reference_config("M0-D", include_opportunity=False)).run()
        self.assertEqual(result["measurements"]["relationships_formed"], 0)
        self.assertEqual(result["measurements"]["relationship_count_final"], 1)

    def test_only_declared_environment_opportunity_forms_relationship(self):
        result = DCOM0(reference_config("M0-D")).run()
        formed = [event for event in result["event_history"] if event["kind"] == "relationship_formed"]
        self.assertEqual(len(formed), 1)
        self.assertEqual(formed[0]["relationship"], "opp-b-c")
        opportunity = next(
            event for event in result["event_history"]
            if event["kind"] == "environment_formation_opportunity"
            and event["details"]["opportunity_id"] == "opp-b-c"
        )
        self.assertEqual(formed[0]["causal_parents"], [opportunity["event_id"]])
        self.assertIn("account:shared-world-budget", formed[0]["details"]["read_footprint"])
        self.assertEqual(formed[0]["provenance"], "declared_environment_opportunity")

    def test_continuous_relationship_state_changes_independently(self):
        static = DCOM0(reference_config("M0-A")).run()
        dynamic = DCOM0(reference_config("M0-B")).run()
        w_static = static["observations"][-1]["relationships"]["r-a-b"]["weight"]
        w_dynamic = dynamic["observations"][-1]["relationships"]["r-a-b"]["weight"]
        h_dynamic = dynamic["observations"][-1]["relationships"]["r-a-b"]["trace"]
        self.assertEqual(w_static, 0.72)
        self.assertGreater(h_dynamic, 0.0)
        self.assertNotAlmostEqual(w_dynamic, w_static, places=6)

    def test_failed_resource_reservation_is_atomic(self):
        result = DCOM0(reference_config("M0-D", initial_resource=0.05)).run()
        self.assertEqual(result["measurements"]["relationships_formed"], 0)
        self.assertGreaterEqual(result["resource_ledger"]["final_stock"], 0.0)
        failed = [entry for entry in result["resource_ledger"]["entries"] if not entry["accepted"]]
        self.assertTrue(failed)
        self.assertFalse(any(event["kind"] == "entity_activated"
                             for event in result["event_history"]))
        self.assertAlmostEqual(result["resource_ledger"]["balance_residual"], 0.0, places=9)

    def test_deterministic_replay(self):
        first = DCOM0(reference_config("M0-D")).run()
        second = DCOM0(reference_config("M0-D")).run()
        self.assertEqual(first, second)

    def test_entity_relabelling_is_equivariant(self):
        base_cfg = reference_config("M0-D")
        base = DCOM0(base_cfg).run()
        mapping = {"a": "x", "b": "z", "c": "y"}
        mapped_cfg = replace(
            base_cfg,
            entities=tuple(replace(e, id=mapping[e.id]) for e in base_cfg.entities),
            relationships=tuple(replace(r, source=mapping[r.source], target=mapping[r.target])
                                for r in base_cfg.relationships),
            opportunities=tuple(replace(o, source=mapping[o.source], target=mapping[o.target])
                                for o in base_cfg.opportunities),
            signals=tuple(replace(s, target=mapping[s.target]) for s in base_cfg.signals),
            perturbations=tuple(replace(p, target_id=mapping[p.target_id])
                                for p in base_cfg.perturbations),
        )
        mapped = DCOM0(mapped_cfg).run()
        mapped_final = mapped["observations"][-1]
        base_final = base["observations"][-1]
        normalized_states = {mapping[k]: v for k, v in base_final["entity_states"].items()}
        self.assertEqual(mapped_final["entity_states"], normalized_states)
        self.assertEqual(mapped_final["connected_components"], base_final["connected_components"])
        for rel_id, base_rel in base_final["relationships"].items():
            mapped_rel = mapped_final["relationships"][rel_id]
            self.assertEqual(mapped_rel["source"], mapping[base_rel["source"]])
            self.assertEqual(mapped_rel["target"], mapping[base_rel["target"]])
            self.assertAlmostEqual(mapped_rel["weight"], base_rel["weight"], places=10)
            self.assertAlmostEqual(mapped_rel["trace"], base_rel["trace"], places=10)

    def test_fixed_step_refinement(self):
        coarse = DCOM0(reference_config("M0-D", step_size=0.02)).run()
        fine = DCOM0(reference_config("M0-D", step_size=0.01)).run()
        coarse_rel = coarse["observations"][-1]["relationships"]["r-a-b"]
        fine_rel = fine["observations"][-1]["relationships"]["r-a-b"]
        self.assertLess(abs(coarse_rel["weight"] - fine_rel["weight"]), 0.003)
        self.assertLess(abs(coarse_rel["trace"] - fine_rel["trace"]), 0.003)

    def test_update_semantics_are_explicit(self):
        sync = DCOM0(reference_config("M0-E")).run()
        async_result = DCOM0(reference_config("M0-F")).run()
        self.assertEqual(sync["parameters"]["update_mode"], "synchronous")
        self.assertEqual(async_result["parameters"]["update_mode"], "asynchronous")
        self.assertTrue(sync["event_history"])
        self.assertTrue(async_result["event_history"])

    def test_schedule_variants_reorder_independent_events_without_changing_outcome(self):
        base = reference_config("M0-D")
        # Add an independent environmental input so two local activations are
        # simultaneously enabled. Their event order may change, but their
        # effects commute in this abundant-resource fixture.
        config = replace(base, signals=base.signals +
                         (EnvironmentalSignal("signal-c", "c", 0.0, 0.20, 1.0),))
        forward = DCOM0(replace(config, event_order="forward")).run()
        reverse = DCOM0(replace(config, event_order="reverse")).run()
        self.assertEqual(forward["parameters"]["event_order"], "forward")
        self.assertEqual(reverse["parameters"]["event_order"], "reverse")
        forward_order = [e["entity"] for e in forward["event_history"]
                         if e["kind"] == "entity_activated"]
        reverse_order = [e["entity"] for e in reverse["event_history"]
                         if e["kind"] == "entity_activated"]
        self.assertNotEqual(forward_order, reverse_order)
        self.assertEqual(forward["observations"][-1], reverse["observations"][-1])
        self.assertAlmostEqual(forward["resource_ledger"]["balance_residual"], 0.0, places=9)
        self.assertAlmostEqual(reverse["resource_ledger"]["balance_residual"], 0.0, places=9)

    def test_perturbation_is_recorded_and_applied(self):
        result = DCOM0(reference_config("M0-D", include_perturbation=True)).run()
        perturbed = [event for event in result["event_history"] if event["kind"] == "entity_perturbed"]
        self.assertEqual(len(perturbed), 1)
        self.assertEqual(perturbed[0]["entity"], "c")
        self.assertEqual(result["observations"][-1]["entity_states"]["c"], "quiescent")
        self.assertIn("opp-b-c", result["observations"][-1]["relationships"])

    def test_causal_parent_references_are_prior_recorded_events(self):
        result = DCOM0(reference_config("M0-D")).run()
        seen = set()
        for event in result["event_history"]:
            for parent in event["causal_parents"]:
                self.assertIn(parent, seen, msg=f"{event['event_id']} has dangling or forward parent {parent}")
            seen.add(event["event_id"])
        self.assertTrue(any(event["kind"] == "environment_perturbation"
                            for event in result["event_history"]))
        self.assertTrue(any(event["kind"] == "environment_formation_opportunity"
                            for event in result["event_history"]))

    def test_non_finite_model_parameters_are_rejected(self):
        config = reference_config("M0-D")
        with self.assertRaises(ValueError):
            DCOM0(replace(config, step_size=float("nan")))
        with self.assertRaises(ValueError):
            bad_relationship = replace(config.relationships[0], eta=float("inf"))
            DCOM0(replace(config, relationships=(bad_relationship,)))

    def test_run_record_discloses_model_boundaries(self):
        result = DCOM0(reference_config("M0-D")).run()
        self.assertEqual(result["environment"]["type"], "declared_abstract_test_fixture")
        self.assertEqual(result["source_revision"], "not_supplied")
        self.assertIn("python_version", result["runtime"])
        self.assertIn("model_native_budget_unit", result["parameters"]["resource_kind"])
        self.assertTrue(any("not a specified xenomorphic world" in x for x in result["limitations"]))


if __name__ == "__main__":
    unittest.main(verbosity=2)
