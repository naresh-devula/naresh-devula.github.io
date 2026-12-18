"""Give the home page its real address, https://naresh-devula.github.io/.

The home page is index.md, so it builds to index.html and GitHub Pages serves
it at the site root with no redirect. Sphinx (canonical link), sphinxext-
opengraph (og:url) and sphinx-sitemap would still spell its URL as
.../index.html, so search results and link previews would show that instead
of the address people type. Point all three at the bare root.
"""

from pathlib import Path


def _home_urls(app):
    root = app.config.html_baseurl.rstrip("/") + "/"
    return root, root + app.config.root_doc + ".html"


def _page_context(app, pagename, templatename, context, doctree):
    if pagename != app.config.root_doc or not app.config.html_baseurl:
        return
    root, index = _home_urls(app)
    context["pageurl"] = root
    if "metatags" in context:
        context["metatags"] = context["metatags"].replace(
            f'content="{index}"', f'content="{root}"')


def _fix_sitemap(app, exception):
    if exception or not app.config.html_baseurl:
        return
    sitemap = Path(app.outdir) / app.config.sitemap_filename
    if sitemap.is_file():
        root, index = _home_urls(app)
        text = sitemap.read_text(encoding="utf-8")
        sitemap.write_text(
            text.replace(f"<loc>{index}</loc>", f"<loc>{root}</loc>"),
            encoding="utf-8")


def setup(app):
    # Priority 900 runs these after opengraph and sitemap (default 500).
    app.connect("html-page-context", _page_context, priority=900)
    app.connect("build-finished", _fix_sitemap, priority=900)
    return {"parallel_read_safe": True, "parallel_write_safe": True}
