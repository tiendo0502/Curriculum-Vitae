<!doctype html>
<html lang="{{ $locale }}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b1020">
  <script>
    (function () {
      var theme;
      try { theme = localStorage.getItem('cv-theme'); } catch (e) {}
      if (theme !== 'light' && theme !== 'dark') {
        theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      }
      document.documentElement.dataset.theme = theme;
      document.querySelector('meta[name="theme-color"]').content = theme === 'light' ? '#f5f7fc' : '#0b1020';
    })();
  </script>
  <meta name="description" content="Personal CV and portfolio of Đỗ Minh Tiến — Full-stack Developer.">
  <title>Đỗ Minh Tiến — Full-stack Developer</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">
  <script>window.__CV__ = @json(['locale' => $locale, 'translations' => $translations]);</script>
  @viteReactRefresh
  @vite(['resources/scss/app.scss', 'resources/js/app.jsx'])
</head>
<body>
  <div id="app"></div>
</body>
</html>
