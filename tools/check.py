"""Verify the documentation locally, with optional trusted component roots."""
import argparse
import hashlib
import json
import re
import struct
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"


def require(ok, reason):
    if not ok:
        raise SystemExit(f"FAIL {reason}")


def data(name):
    return json.loads((ROOT / name).read_text(encoding="utf-8"))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("roots", nargs="*", type=Path, help="Memory, Capital, Dot")
    roots = parser.parse_args().roots
    require(len(roots) in (0, 3), "provide all three source directories or none")
    manifest = data("components.json")
    modules = manifest["components"]
    remote = {}
    for key, source in zip(("memory", "capital", "dot"), roots):
        info = modules[key]
        remote[info["repo"]] = source.resolve()
        if key != "dot":
            require(data(source.resolve() / "package.json")["version"] == info["version"], key)
        else:
            require(info["version"] in (source / "CHANGELOG.md").read_text(encoding="utf-8"), key)
        folder = source / ("screenshots" if key == "dot" else "docs/images")
        for image in (ASSETS / key).glob("*.png"):
            if key == "dot" and image.name in info["captures"]:
                continue
            require(image.read_bytes() == (folder / image.name).read_bytes(), image.name)

    pages = {p: p.read_text(encoding="utf-8") for folder in (ROOT, ROOT/"docs", ROOT/"demo")
             for p in folder.glob("*.md")}
    readme = pages[ROOT / "README.md"]
    require(manifest["version"] in readme, "umbrella version")
    for name, digest in modules["dot"]["captures"].items():
        require(hashlib.sha256((ASSETS / "dot" / name).read_bytes()).hexdigest() == digest, name)
    for info in modules.values():
        require(info["version"] in readme, info["name"])
        if info.get("repo"):
            require(re.fullmatch(r"[a-f0-9]{40}", info["commit"]), info["name"])
            require(info["repo"] + "/tree/" + info["commit"] in readme, info["repo"])

    targets = set()
    urls = set()
    count = 0
    for file, raw in pages.items():
        body = re.sub(r"```.*?```", "", raw, flags=re.S)
        for ref in re.findall(r'''(?:\]\(|(?:href|src)=["'])([^\s)"']+)''', body):
            u = urlsplit(ref)
            if u.scheme or u.netloc:
                require(u.scheme == "https" and not u.username and u.hostname in {
                    "github.com", "chatgpt.com", "claude.ai", "dash.cloudflare.com",
                    "developers.cloudflare.com", "gemini.google.com", "learn.microsoft.com",
                    "localhost", "make.powerautomate.com", "nodejs.org", "script.google.com",
                    "sheets.google.com", "sheets.new", "support.google.com", "support.claude.com",
                    "developers.google.com", "help.openai.com"
                }, ref)
                urls.add(ref)
                for info in modules.values():
                    repo = info.get("repo")
                    if repo and ref.startswith(repo + "/archive/"):
                        require(ref == repo + "/archive/" + info["commit"] + ".zip", ref)
                    if repo and ref.startswith((repo + "/tree/", repo + "/blob/")):
                        parts = ref[len(repo):].split("/", 3)
                        require(parts[2] == info["commit"], ref)
                        if repo in remote and len(parts) == 4:
                            require((remote[repo] / unquote(parts[3].split("#")[0])).exists(), ref)
                continue
            dest = (file.parent / unquote(u.path)).resolve() if u.path else file
            require(dest.is_relative_to(ROOT) and dest.is_file(), f"{file.name} → {ref}")
            if u.fragment:
                titles = re.findall(r"^#+ (.+)$", pages[dest], re.M)
                ids = {re.sub(r"[^\w -]", "", t.lower()).replace(" ", "-") for t in titles}
                require(unquote(u.fragment) in ids, ref)
            targets.add(dest)
            count += 1
    for file in ("dot.md", "memory.md", "capital.md", "outlook-setup.md"):
        require((ROOT / "docs" / file) in targets, file)
    for page in pages:
        require(page in targets, f"orphan page {page.name}")

    shots = sorted(ASSETS.glob("*/*.png"))
    for path in shots:
        require(path in targets, f"unused {path.name}")
    require(len(shots) == 21, "update screenshot inventory")
    require(struct.unpack(">II", (ASSETS / "social-preview.png").read_bytes()[16:24])
            == (1280, 640), "social preview dimensions")
    require((ROOT / "demo/JonahOS-Tour.mp4").read_bytes()[4:8] == b"ftyp", "tour")
    tour = (ROOT / "demo/JonahOS-Tour.gif").read_bytes()
    require(tour.startswith(b"GIF89a") and b"NETSCAPE2.0\x03\x01\x00\x00" in tour[:1024], "looping tour")
    top = readme.partition("## Start here")[0]
    require('src="demo/JonahOS-Tour.gif"' in top and 'href="demo/JonahOS-Tour.mp4"' in top,
            "tour and video link near the top of the README")
    instructions = (ROOT / "examples/assistant-instructions.txt").read_text(encoding="utf-8")
    require(0 < len(instructions) <= 1500, "assistant instruction length")
    require("```text\n" + instructions + "```" in pages[ROOT / "docs/memory.md"],
            "assistant instructions match the copyable block")
    require(data("examples/checkpoint.json")["expected_version"] == 0, "fresh record")
    require(data("examples/capital-binding.json")["services"][0]["entrypoint"]
            == "CrmService", "binding")
    profile = data("examples/profile.example.json")
    for field in ("calendarWrites", "invitationReplies", "recordHistory", "sharedMemory"):
        require(profile[field] is False, field)
    print(f"PASS {len(pages)} pages, {count} internal links, {len(urls)} external destinations, "
          f"{len(shots)} screenshots, media, versions and examples")
    if roots:
        print("PASS source versions, screenshot bytes and pinned repository paths")


if __name__ == "__main__":
    main()
