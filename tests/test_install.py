import contextlib
import io
import re
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import install


class InstallTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.files = install.core_files()
        capture = contextlib.redirect_stdout(io.StringIO())
        capture.__enter__()
        self.addCleanup(capture.__exit__, None, None, None)

    def test_preview_offline(self):
        with patch("sys.argv", ["install.py", str(self.root), "--dry-run"]), \
                patch("subprocess.check_output") as git:
            install.main()
            git.assert_not_called()
        self.assertEqual(list(self.root.iterdir()), [])

    def test_preserves_customizations(self):
        for name in ["README.md", "AGENTS.md", ".agents/PROJECT.md"]:
            path = self.root / name
            path.parent.mkdir(exist_ok=True)
            path.write_bytes(b"local")
        install.install(self.root, self.files)
        install.install(self.root, self.files)
        for name in ["README.md", "AGENTS.md", ".agents/PROJECT.md"]:
            self.assertEqual((self.root / name).read_bytes(), b"local")
        self.assertTrue((self.root / "docs/agents/testing.md").is_file())

    def test_links_and_skills(self):
        install.install(self.root, self.files)
        for name in self.files:
            doc = self.root / name
            content = doc.read_text(encoding="utf-8")
            for link in re.findall(r'\]\(([^)#]+)', content):
                if "://" not in link:
                    self.assertTrue((doc.parent / link).is_file(), (name, link))
            if name.name == "SKILL.md":
                self.assertTrue(content.startswith(f"---\nname: {name.parent.name}\ndescription: "))

    def test_file_in_place_of_directory(self):
        (self.root / "docs").write_bytes(b"keep")
        with self.assertRaises(ValueError):
            install.install(self.root, self.files)
        self.assertFalse((self.root / "AGENTS.md").exists())

    def test_symlink_escape(self):
        with tempfile.TemporaryDirectory() as other:
            try:
                (self.root / ".agents").symlink_to(other, target_is_directory=True)
            except OSError as error:
                self.skipTest(str(error))
            with self.assertRaises(ValueError):
                install.install(self.root, self.files)
            self.assertFalse(list(Path(other).iterdir()))
            self.assertFalse((self.root / "AGENTS.md").exists())
