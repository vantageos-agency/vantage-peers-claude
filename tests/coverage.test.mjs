import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const plugin = join(root, "plugins", "vantage-peers");
const { capabilities } = JSON.parse(
  readFileSync(join(root, "tests", "capabilities.json"), "utf8"),
);

test("capabilities.json mirrors the 8 website capabilities", () => {
  assert.equal(capabilities.length, 8);
});

for (const { slug, skills } of capabilities) {
  test(`${slug}: has at least one skill`, () => {
    assert.ok(skills.length > 0, `no skill declared for ${slug}`);
    for (const skill of skills) {
      const file = join(plugin, "skills", skill, "SKILL.md");
      assert.ok(existsSync(file), `missing skill file ${file}`);
      const text = readFileSync(file, "utf8");
      assert.match(text, new RegExp(`^---\\nname: ${skill}\\n`), `${skill}: bad frontmatter name`);
    }
  });

  test(`${slug}: has a slash command that runs its skill`, () => {
    const file = join(plugin, "commands", `${slug}.md`);
    assert.ok(existsSync(file), `missing command file ${file}`);
    const text = readFileSync(file, "utf8");
    assert.match(text, /^---\ndescription: .+\n---\n/, `${slug}: command needs a description`);
    assert.ok(
      skills.some((skill) => text.includes(`\`${skill}\``)),
      `${slug}: command does not name its skill`,
    );
  });
}
