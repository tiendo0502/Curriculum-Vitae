<?php

namespace App\Http\Controllers;

use Illuminate\Contracts\View\View;

class CvController extends Controller
{
    /**
     * Supported CV languages. The first one is the default.
     */
    private const LOCALES = ['vi', 'en'];

    public function __invoke(): View
    {
        $translations = [];
        foreach (self::LOCALES as $locale) {
            $translations[$locale] = trans('cv', [], $locale);
        }

        return view('app', [
            'locale' => self::LOCALES[0],
            'translations' => $translations,
        ]);
    }
}
