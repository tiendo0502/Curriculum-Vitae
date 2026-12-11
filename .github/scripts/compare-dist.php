<?php

/**
 * Compare two static builds produced by "npm run export" and print a
 * Markdown report (used by the "compare" job of .github/workflows/ci-cd.yml).
 *
 * Usage: php compare-dist.php <base-dist> <head-dist>
 */
if ($argc !== 3) {
    fwrite(STDERR, "Usage: php compare-dist.php <base-dist> <head-dist>\n");
    exit(2);
}

[$baseDir, $headDir] = [rtrim($argv[1], '/'), rtrim($argv[2], '/')];

foreach ([$baseDir, $headDir] as $dir) {
    if (! is_file($dir.'/index.html')) {
        fwrite(STDERR, "{$dir}/index.html not found\n");
        exit(2);
    }
}

const MAX_DIFF_CHARS = 20000;

/** Strip Vite content hashes: app-DrcAkJKO.js -> app.js */
function stripHash(string $path): string
{
    return preg_replace('/-[A-Za-z0-9_-]{8}(\.[a-z0-9]+)$/', '$1', $path);
}

/** Split index.html into the CV text (window.__CV__) and the remaining markup. */
function readPage(string $dir): array
{
    $html = file_get_contents($dir.'/index.html');
    $data = [];

    $html = preg_replace_callback('/window\.__CV__ = (.*?);<\/script>/s', function ($m) use (&$data) {
        $data = json_decode($m[1], true, 512, JSON_THROW_ON_ERROR);

        return 'window.__CV__ = /* see "CV content" */;</script>';
    }, $html, 1);

    $html = preg_replace_callback('#/build/assets/[^"\']+#', fn ($m) => stripHash($m[0]), $html);
    $html = str_replace('><', ">\n<", $html);

    return [flatten($data), $html."\n"];
}

/** {"a":{"b":"x"}} -> "a.b = \"x\"\n" */
function flatten(array $data, string $prefix = ''): string
{
    $lines = '';
    foreach ($data as $key => $value) {
        $path = $prefix === '' ? (string) $key : "{$prefix}.{$key}";
        $lines .= is_array($value) && $value !== []
            ? flatten($value, $path)
            : $path.' = '.json_encode($value, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)."\n";
    }

    return $lines;
}

function unifiedDiff(string $old, string $new): string
{
    if ($old === $new) {
        return '';
    }

    $tmp = sys_get_temp_dir();
    $a = tempnam($tmp, 'base');
    $b = tempnam($tmp, 'head');
    file_put_contents($a, $old);
    file_put_contents($b, $new);
    exec('diff -U1 --label base --label head '.escapeshellarg($a).' '.escapeshellarg($b), $out);
    unlink($a);
    unlink($b);

    $diff = implode("\n", $out);

    return strlen($diff) > MAX_DIFF_CHARS
        ? substr($diff, 0, MAX_DIFF_CHARS)."\n... (diff truncated)"
        : $diff;
}

/** normalized path => [size in bytes, content hash] */
function listFiles(string $dir): array
{
    $files = [];
    $it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($dir, FilesystemIterator::SKIP_DOTS));
    foreach ($it as $file) {
        $rel = substr($file->getPathname(), strlen($dir) + 1);
        if ($rel !== 'index.html' && $rel !== 'build/manifest.json') {
            $files[stripHash($rel)] = [$file->getSize(), md5_file($file->getPathname())];
        }
    }
    ksort($files);

    return $files;
}

function kb(int $bytes): string
{
    return number_format($bytes / 1024, 1).' KB';
}

function codeBlock(string $diff): string
{
    return "```diff\n{$diff}\n```\n\n";
}

[$baseText, $baseHtml] = readPage($baseDir);
[$headText, $headHtml] = readPage($headDir);
$textDiff = unifiedDiff($baseText, $headText);
$htmlDiff = unifiedDiff($baseHtml, $headHtml);

$baseFiles = listFiles($baseDir);
$headFiles = listFiles($headDir);
$rows = [];
foreach (array_unique(array_merge(array_keys($baseFiles), array_keys($headFiles))) as $path) {
    [$old, $oldHash] = $baseFiles[$path] ?? [null, null];
    [$new, $newHash] = $headFiles[$path] ?? [null, null];
    if ($oldHash === $newHash) {
        continue;
    }
    $status = $old === null ? 'added' : ($new === null ? 'removed' : 'changed');
    $delta = ($new ?? 0) - ($old ?? 0);
    $rows[] = sprintf('| `%s` | %s | %s | %s | %s%s |', $path, $status,
        $old === null ? '-' : kb($old), $new === null ? '-' : kb($new), $delta >= 0 ? '+' : '', kb($delta));
}
sort($rows);

$out = "<!-- build-compare -->\n## Build compare: base vs this PR\n\n";

if ($textDiff === '' && $htmlDiff === '' && $rows === []) {
    echo $out."No differences in the exported site.\n";
    exit(0);
}

$out .= "### CV content (lang/*.php)\n";
$out .= $textDiff === '' ? "_No changes._\n\n" : codeBlock($textDiff);

$out .= "### Page markup (index.html, asset hashes ignored)\n";
$out .= $htmlDiff === '' ? "_No changes._\n\n" : codeBlock($htmlDiff);

$out .= "### Assets (JS / CSS / images)\n";
$out .= $rows === []
    ? "_No changes._\n"
    : "| File | Status | Base | Head | Delta |\n| --- | --- | --- | --- | --- |\n".implode("\n", $rows)."\n"
      ."\n_Component (JSX) changes only show up here as a JS size change; see the Files changed tab for the source diff._\n";

echo $out;
