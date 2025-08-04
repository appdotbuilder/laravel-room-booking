<?php

use Symfony\Component\Finder\Finder;

arch()->preset()->php()->ignoring(['dd', 'dump']);

arch()->preset()->laravel();
arch()->preset()->relaxed();
arch()->preset()->security()->ignoring(['array_rand', 'parse_str', 'mt_rand', 'uniqid', 'sha1']);

arch('annotations')
    ->expect('App')
    ->toUseStrictEquality()
    ->toHavePropertiesDocumented()
    ->toHaveMethodsDocumented();

arch('test files should follow naming convention')
    ->expect(function () {
        $finder = Finder::create()
            ->in(['tests/Feature', 'tests/Unit'])
            ->files()
            ->name('*.php');

        $invalidFiles = [];
        foreach ($finder as $file) {
            $content = file_get_contents($file->getRealPath());
            if (preg_match('/class\s+\w+\s+extends\s+(Tests\\\\)?TestCase/', $content)) {
                $filename = $file->getFilename();
                if (!str_ends_with($filename, 'Test.php')) {
                    $invalidFiles[] = $file->getRealPath();
                }
            }
        }

        return $invalidFiles;
    })
    ->toBeEmpty();
