<?php

namespace App\Console\Commands;

use App\Http\Controllers\CvController;
use Illuminate\Console\Command;
use Illuminate\Filesystem\Filesystem;
use Illuminate\Support\Facades\Vite;

/**
 * Renders the CV page to plain static files so it can be hosted on
 * Cloudflare Pages (which cannot run PHP).
 */
class ExportStaticSite extends Command
{
    protected $signature = 'cv:export {--output=dist : Output directory, relative to the project root}';

    protected $description = 'Export the CV as a static site (run "npm run build" first)';

    public function handle(Filesystem $files): int
    {
        if (! $files->exists(public_path('build/manifest.json'))) {
            $this->error('public/build/manifest.json not found. Run "npm run build" first.');

            return self::FAILURE;
        }

        // Always use the production build, even if "npm run dev" is running,
        // and emit root-relative asset URLs instead of APP_URL-based ones.
        Vite::useHotFile(storage_path('framework/cv-export.hot'));
        Vite::createAssetPathsUsing(fn (string $path) => '/'.ltrim($path, '/'));

        $html = app(CvController::class)()->render();

        $output = base_path($this->option('output'));
        $files->deleteDirectory($output);
        $files->ensureDirectoryExists($output);
        $files->put($output.'/index.html', $html);
        $files->copyDirectory(public_path('build'), $output.'/build');

        foreach (['favicon.ico', 'robots.txt'] as $asset) {
            if ($files->exists(public_path($asset))) {
                $files->copy(public_path($asset), $output.'/'.$asset);
            }
        }

        $this->info("Static site exported to {$this->option('output')}/");

        return self::SUCCESS;
    }
}
