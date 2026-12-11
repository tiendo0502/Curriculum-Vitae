<?php

namespace Tests\Feature;

use Tests\TestCase;

class CvPageTest extends TestCase
{
    public function test_cv_page_renders_react_root_with_both_languages(): void
    {
        $this->withoutVite();

        $response = $this->get('/');

        $response->assertOk();
        $response->assertSee('<div id="app"></div>', false);
        $response->assertSee('window.__CV__', false);
        // @json escapes unicode, so compare against json_encode output.
        $response->assertSee(trim(json_encode(['navAbout' => 'Giới thiệu']), '{}'), false);
        $response->assertSee(trim(json_encode(['navAbout' => 'About']), '{}'), false);
    }
}
