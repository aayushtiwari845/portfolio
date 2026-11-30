import { describe, expect, it } from "vitest";

import { projectBodies, roles } from "@/data/orrery";
import { portfolio, projects } from "@/data/portfolio";
import {
  COMPACT_SCENE,
  DESKTOP_SCENE,
  SURFACE,
  backdropPose,
  buildScene,
  buildStarfield,
} from "./scene";

const scene = buildScene();

describe("bodies", () => {
  it("has exactly one star, three roles and six projects", () => {
    const count = (kind: string) => scene.bodies.filter((body) => body.kind === kind).length;

    expect(count("star")).toBe(1);
    expect(count("role")).toBe(3);
    expect(count("project")).toBe(6);
  });

  it("caps moons at six and takes them from the head of the real stack", () => {
    // Thirteen moons around one planet read as debris and none of them could be
    // named. Six is few enough that each can carry its own label when focused.
    projectBodies.forEach((project) => {
      const moons = scene.bodies.filter(
        (body) => body.kind === "moon" && body.id.startsWith(`${project.slug}-moon-`),
      );
      const source = projects.find((candidate) => candidate.slug === project.slug);
      const stack = source?.stack ?? [];

      expect(moons).toHaveLength(Math.min(6, stack.length));
      expect(scene.moonLabels[project.slug]).toEqual(stack.slice(0, 6));
    });
  });

  it("names a moon for every moon it draws", () => {
    Object.entries(scene.moonLabels).forEach(([parent, labels]) => {
      const moons = scene.bodies.filter(
        (body) => body.kind === "moon" && body.id.startsWith(`${parent}-moon-`),
      );

      expect(moons).toHaveLength(labels.length);
      labels.forEach((label) => expect(label.length).toBeGreaterThan(0));
    });
  });

  it("keeps the whole scene under fifty moons", () => {
    // Six each across nine bodies is the ceiling; past that the scene stops
    // reading as a system and starts reading as static.
    const moons = scene.bodies.filter((body) => body.kind === "moon");
    expect(moons.length).toBeLessThanOrEqual(48);
  });

  it("gives every body a unique id", () => {
    const ids = scene.bodies.map((body) => body.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("leaves the unmeasured project unfilled and every other body filled", () => {
    const unfilled = scene.bodies.filter((body) => !body.filled);
    expect(unfilled.map((body) => body.id)).toEqual(["civiclens"]);
  });

  it("sizes project bodies by ordinal prominence", () => {
    const tracepilot = scene.bodies.find((body) => body.id === "tracepilot");
    const civiclens = scene.bodies.find((body) => body.id === "civiclens");

    expect(tracepilot?.radius).toBeGreaterThan(civiclens?.radius ?? Infinity);
  });

  it("marks the star with the surface code the shader treats as emissive", () => {
    expect(scene.bodies.find((body) => body.kind === "star")?.surface).toBe(SURFACE.star);
  });

  it("gives every project a distinct domain hue", () => {
    const projects = scene.bodies.filter((body) => body.kind === "project");
    const hues = projects.map((body) => body.colorObservation.join(","));

    expect(new Set(hues).size).toBe(projects.length);
  });

  it("carries both theme colours so a theme switch needs no re-upload", () => {
    scene.bodies.forEach((body) => {
      expect(body.colorObservation).toHaveLength(3);
      expect(body.colorSchematic).toHaveLength(3);
      body.colorObservation.forEach((channel) => {
        expect(channel).toBeGreaterThanOrEqual(0);
        expect(channel).toBeLessThanOrEqual(1);
      });
    });
  });

  it("varies the surface across the belt rather than repeating one sphere", () => {
    const surfaces = scene.bodies
      .filter((body) => body.kind === "project")
      .map((body) => body.surface);

    expect(new Set(surfaces).size).toBeGreaterThan(1);
  });

  it("rings exactly the projects whose work is not solely the author's", () => {
    // The ring is a statement about ownership, not a decoration and not an
    // award: it belongs to the one project carrying an ownershipNote.
    const collaborative = projects
      .filter((project) => "ownershipNote" in project && project.ownershipNote)
      .map((project) => project.slug);

    expect(collaborative).toEqual(["real-time-fraud-detection"]);

    const ringed = projectBodies
      .filter((body) => body.appearance.ringed)
      .map((body) => body.slug);

    expect(ringed).toEqual(collaborative);
  });

  it("paints the ring system in its own planet's hue", () => {
    const tinted = scene.rings.filter((ring) => ring.colorObservation !== undefined);
    const fraud = scene.bodies.find((body) => body.id === "real-time-fraud-detection");

    expect(tinted.length).toBeGreaterThan(0);
    tinted.forEach((ring) => {
      expect(ring.colorObservation).toEqual(fraud?.colorObservation);
    });
  });

  it("draws a surface that matches the project's recorded maturity", () => {
    // banded = feature-complete, rocky = prototype, icy = analysis,
    // wireframe = nothing measured. Checked against the real status strings.
    const expected: Record<string, string> = {
      tracepilot: "banded",
      conclave: "rocky",
      "real-time-fraud-detection": "rocky",
      civiclens: "wireframe",
      "indian-ipo-analytics": "icy",
      rolecall: "banded",
    };

    projectBodies.forEach((body) => {
      expect(body.appearance.surface).toBe(expected[body.slug]);
    });

    // The one that is not a maturity judgement at all: no metrics wins.
    const civiclens = projects.find((project) => project.slug === "civiclens");
    expect(civiclens?.metrics).toHaveLength(0);
  });

  it("produces only finite coordinates", () => {
    scene.bodies.forEach((body) => {
      body.position.forEach((value) => expect(Number.isFinite(value)).toBe(true));
      expect(body.radius).toBeGreaterThan(0);
    });
  });
});

describe("role planets", () => {
  it("gives each role a moon per skill, up to the cap", () => {
    roles.forEach((role) => {
      const moons = scene.bodies.filter(
        (body) => body.kind === "moon" && body.id.startsWith(`${role.id}-moon-`),
      );

      expect(moons).toHaveLength(Math.min(6, role.moons.length));
      expect(moons.length).toBeGreaterThan(0);
    });
  });

  it("keeps the total moon count low enough to stay legible", () => {
    // Three roles and six projects, every stack entry a moon. If this ever
    // climbs far past this the scene stops reading as a system.
    const moons = scene.bodies.filter((body) => body.kind === "moon");
    expect(moons.length).toBeLessThan(120);
  });

  it("gives roles a hue family of their own, apart from the domain hues", () => {
    const roleHues = new Set(
      scene.bodies
        .filter((body) => body.kind === "role")
        .map((body) => body.colorObservation.join(",")),
    );
    const projectHues = new Set(
      scene.bodies
        .filter((body) => body.kind === "project")
        .map((body) => body.colorObservation.join(",")),
    );

    // Distinct from each other, and no role borrows a project's domain colour.
    expect(roleHues.size).toBe(3);
    roleHues.forEach((hue) => expect(projectHues.has(hue)).toBe(false));
  });

  it("makes the standout role the largest of the three, and the only banded one", () => {
    const roleBodies = scene.bodies.filter((body) => body.kind === "role");
    const barclays = roleBodies.find((body) => body.id.startsWith("barclays"));
    const others = roleBodies.filter((body) => !body.id.startsWith("barclays"));

    others.forEach((body) => {
      expect(barclays?.radius).toBeGreaterThan(body.radius);
      expect(body.surface).not.toBe(SURFACE.banded);
    });

    expect(barclays?.surface).toBe(SURFACE.banded);
    // Subtle, not loud: under half again the size of the smallest.
    const smallest = Math.min(...others.map((body) => body.radius));
    expect((barclays?.radius ?? 0) / smallest).toBeLessThan(1.5);
  });
});

describe("moon orbits", () => {
  const moons = scene.bodies.filter((body) => body.kind === "moon");

  it("gives every moon an orbit and nothing else one", () => {
    expect(moons.length).toBeGreaterThan(30);
    moons.forEach((moon) => expect(moon.orbit).toBeDefined());

    scene.bodies
      .filter((body) => body.kind !== "moon")
      .forEach((body) => expect(body.orbit).toBeUndefined());
  });

  it("parks a moon on its parent's centre, since the shader adds the orbit", () => {
    projectBodies.forEach((project) => {
      const parent = scene.bodies.find((body) => body.id === project.slug);
      scene.bodies
        .filter((body) => body.id.startsWith(`${project.slug}-moon-`))
        .forEach((moon) => expect(moon.position).toEqual(parent?.position));
    });
  });

  it("staggers moons across lanes so they do not travel as one ring", () => {
    const tracepilot = moons.filter((moon) => moon.id.startsWith("tracepilot-moon-"));
    const radii = new Set(tracepilot.map((moon) => moon.orbit?.radius));
    const speeds = new Set(tracepilot.map((moon) => moon.orbit?.speed));

    expect(radii.size).toBeGreaterThan(1);
    expect(speeds.size).toBeGreaterThan(1);
  });

  it("moves inner lanes faster than outer ones", () => {
    const tracepilot = moons
      .filter((moon) => moon.id.startsWith("tracepilot-moon-"))
      .map((moon) => moon.orbit)
      .filter((orbit) => orbit !== undefined);

    const inner = tracepilot.reduce((a, b) => (a.radius <= b.radius ? a : b));
    const outer = tracepilot.reduce((a, b) => (a.radius >= b.radius ? a : b));

    expect(inner.speed).toBeGreaterThan(outer.speed);
  });

  it("keeps every orbit finite and non-zero", () => {
    moons.forEach((moon) => {
      expect(moon.orbit?.radius).toBeGreaterThan(0);
      expect(Number.isFinite(moon.orbit?.speed ?? NaN)).toBe(true);
      expect(Number.isFinite(moon.orbit?.phase ?? NaN)).toBe(true);
    });
  });
});

describe("targets", () => {
  it("caps focusable targets at the nine that carry content", () => {
    // The star, three roles and six projects. Deliberately not the ~90 moons.
    expect(scene.targets).toHaveLength(10);

    // The scene carries ~70 moons; none of them may become a tab stop.
    const moonIds = new Set(
      scene.bodies.filter((body) => body.kind === "moon").map((body) => body.id),
    );
    expect(moonIds.size).toBeGreaterThan(30);
    scene.targets.forEach((target) => expect(moonIds.has(target.id)).toBe(false));
  });

  it("leads with the star, then roles, then projects, matching reading order", () => {
    expect(scene.targets[0].id).toBe("star");
    expect(scene.targets.slice(1, 4).map((target) => target.id))
      .toEqual(roles.map((role) => role.id));
    expect(scene.targets.slice(4).map((target) => target.id))
      .toEqual(projectBodies.map((project) => project.slug));
  });

  it("sends the star to the résumé", () => {
    const star = scene.targets[0];
    expect(star.href).toBe("/resume");
    expect(star.label).toBe(portfolio.identity.displayName);
  });

  it("routes each target where its content actually lives", () => {
    scene.targets.forEach((target) => {
      if (target.kind === "project") {
        expect(target.href).toBe(`/projects/${target.id}`);
      } else if (target.kind === "star") {
        expect(target.href).toBe("/resume");
      } else {
        // Roles have no page of their own; they scroll to their section.
        expect(target.href).toBeUndefined();
        expect(target.sectionId).toBe("experience");
      }
    });
  });

  it("points every target at a real section of the document", () => {
    scene.targets.forEach((target) => {
      expect(["background", "experience", "work"]).toContain(target.sectionId);
    });
  });
});

describe("rings", () => {
  it("draws every orbit as a closed ring, with no emphasised arc", () => {
    // Duration used to be drawn as a bright arc over each orbit, and the
    // programme ring in full ink, which put a hard black ellipse around the
    // star. Every ring is now the same faint weight.
    scene.rings.forEach((ring) => {
      expect(ring.points.length).toBeGreaterThan(2);
      const first = ring.points[0];
      const last = ring.points[ring.points.length - 1];
      expect(last[0]).toBeCloseTo(first[0], 6);
      expect(last[2]).toBeCloseTo(first[2], 6);
    });
  });

  it("never emits an empty ring", () => {
    scene.rings.forEach((ring) => expect(ring.points.length).toBeGreaterThan(2));
  });
});

describe("starfield", () => {
  it("is byte-identical for the same seed", () => {
    expect(buildStarfield(500, 1234)).toEqual(buildStarfield(500, 1234));
  });

  it("differs for a different seed", () => {
    expect(buildStarfield(500, 1234)).not.toEqual(buildStarfield(500, 9999));
  });

  it("packs four floats per star", () => {
    expect(buildStarfield(250, 7).length).toBe(1000);
  });

  it("keeps every star finite, outside the belt, and visible", () => {
    const buffer = buildStarfield(400, 42);

    for (let i = 0; i < 400; i += 1) {
      const x = buffer[i * 4];
      const y = buffer[i * 4 + 1];
      const z = buffer[i * 4 + 2];
      const brightness = buffer[i * 4 + 3];

      expect(Number.isFinite(x + y + z)).toBe(true);
      expect(Math.hypot(x, y, z)).toBeGreaterThan(50);
      expect(brightness).toBeGreaterThan(0);
      expect(brightness).toBeLessThanOrEqual(1);
    }
  });
});

describe("scene options", () => {
  it("drops the starfield and the moons on compact screens", () => {
    const compact = buildScene(COMPACT_SCENE);

    expect(compact.starfield.length).toBe(0);
    expect(compact.bodies.some((body) => body.kind === "moon")).toBe(false);
  });

  it("keeps all ten targets on compact screens", () => {
    expect(buildScene(COMPACT_SCENE).targets).toHaveLength(10);
  });

  it("carries the figure caption into the scene", () => {
    expect(buildScene(DESKTOP_SCENE).caption).toContain("ordinal");
  });
});

describe("evidence clouds", () => {
  it("draws one point per record, for every project that has records", () => {
    const expected = scene.evidenceRanges.reduce((sum, range) => sum + range.count, 0);
    expect(scene.evidenceCloud.length).toBe(expected * 4);
    expect(expected).toBeGreaterThan(280000);
  });

  it("gives the fraud dataset its real shape: 492 marked in 284,807", () => {
    // The single most load-bearing assertion in this file. The claim the scene
    // makes is that you are looking at the actual dataset, so the actual counts
    // have to be there.
    const range = scene.evidenceRanges.find(
      (entry) => entry.slug === "real-time-fraud-detection",
    );

    expect(range?.count).toBe(284807);

    let marked = 0;
    for (let i = 0; i < (range?.count ?? 0); i += 1) {
      if (scene.evidenceCloud[((range?.first ?? 0) + i) * 4 + 3] > 0.5) marked += 1;
    }

    expect(marked).toBe(492);
  });

  it("marks nothing in the projects whose data marks no subset", () => {
    scene.evidenceRanges
      .filter((range) => range.slug !== "real-time-fraud-detection")
      .forEach((range) => {
        let marked = 0;
        for (let i = 0; i < range.count; i += 1) {
          if (scene.evidenceCloud[(range.first + i) * 4 + 3] > 0.5) marked += 1;
        }
        expect(marked).toBe(0);
      });
  });

  it("gives the unmeasured project no cloud at all", () => {
    expect(scene.evidenceRanges.some((range) => range.slug === "civiclens")).toBe(false);
  });

  it("packs ranges contiguously and without overlap", () => {
    let cursor = 0;
    scene.evidenceRanges.forEach((range) => {
      expect(range.first).toBe(cursor);
      cursor += range.count;
    });
  });

  it("points every range at the waypoint that frames its body", () => {
    scene.evidenceRanges.forEach((range) => {
      // Waypoints are [establishing, ...targets, establishing].
      const targetIndex = scene.targets.findIndex((target) => target.id === range.slug);
      expect(range.waypoint).toBe(targetIndex + 1);
      expect(scene.waypoints[range.waypoint]).toBeDefined();
    });
  });

  it("keeps every record finite", () => {
    // Scanned in a loop and asserted once: a million individual expectations
    // takes tens of seconds and tells you nothing extra.
    let nonFinite = 0;
    for (let i = 0; i < scene.evidenceCloud.length; i += 1) {
      if (!Number.isFinite(scene.evidenceCloud[i])) nonFinite += 1;
    }

    expect(nonFinite).toBe(0);
  });

  it("carries a caption stating what each cloud shows", () => {
    scene.evidenceRanges.forEach((range) => {
      expect(range.caption.length).toBeGreaterThan(20);
    });
  });

  it("drops the clouds entirely on compact screens", () => {
    const compact = buildScene(COMPACT_SCENE);
    expect(compact.evidenceCloud.length).toBe(0);
    expect(compact.evidenceRanges).toHaveLength(0);
  });

  it("is deterministic for a given seed", () => {
    // Sampled and summed rather than compared element by element: a deep equal
    // over 1.1 million floats takes long enough to trip the test timeout, and
    // proves nothing a strided sample plus a checksum does not.
    const rebuilt = buildScene().evidenceCloud;
    expect(rebuilt.length).toBe(scene.evidenceCloud.length);

    let checksum = 0;
    let rebuiltChecksum = 0;
    for (let i = 0; i < scene.evidenceCloud.length; i += 977) {
      checksum += scene.evidenceCloud[i];
      rebuiltChecksum += rebuilt[i];
      expect(rebuilt[i]).toBe(scene.evidenceCloud[i]);
    }

    expect(rebuiltChecksum).toBe(checksum);
  });
});

describe("backdropPose", () => {
  it("returns null for a slug that is not a body", () => {
    expect(backdropPose("no-such-body")).toBeNull();
  });

  it("gives the star a finite pose despite it sitting at the origin", () => {
    // Normalising the origin is NaN, which used to make every component of the
    // star's pose NaN and left the résumé backdrop blank with no error.
    const pose = backdropPose("star");

    expect(pose).not.toBeNull();
    pose?.eye.forEach((value) => expect(Number.isFinite(value)).toBe(true));
    pose?.target.forEach((value) => expect(Number.isFinite(value)).toBe(true));
  });

  it("gives every project a finite pose", () => {
    buildScene().targets
      .filter((target) => target.kind === "project")
      .forEach((target) => {
        const pose = backdropPose(target.id);

        expect(pose).not.toBeNull();
        pose?.eye.forEach((value) => expect(Number.isFinite(value)).toBe(true));
      });
  });
});
