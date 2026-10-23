# Local capture

Captured on 23 October 2026 from base revision `4e3370593e7ea747a9cbe6590c18d134a8a6eec0` with the documentation and display-label changes in this commit.

Hugo extended 0.145.0 on Linux ARM64. Production build completed with 16 pages. A second build used --baseURL http://127.0.0.1:8137/ and a loopback-only static server. Chromium rendered the home page at 1440 by 1050. External requests, including analytics, were blocked. The screenshot shows the viewport, not every section or page. No newsletter submission or deployment was performed.

Commands from the repository root:

```sh
hugo --minify
```

Image: [home.png](home.png)
