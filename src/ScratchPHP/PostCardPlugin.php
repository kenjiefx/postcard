<?php 

namespace App\ScratchPHP;
use Kenjiefx\ScratchPHP\App\Extensions\ExtensionInterface;
use Kenjiefx\ScratchPHP\App\Events\ListensTo;
use Kenjiefx\ScratchPHP\App\Events\Instances\PageJSBuildCompleteEvent;
use Kenjiefx\ScratchPHP\App\Events\Instances\PageBeforeBuildEvent;

class PostCardPlugin implements ExtensionInterface {

    /**
     * Indicates whether the TypeScript compiler has been executed.
     * This is used to prevent multiple compilations during the same request.
     */
    public static bool $hasTsCompiled = false;

    #[ListensTo(PageBeforeBuildEvent::class)]
    public function beforePageBuild(PageBeforeBuildEvent $event): void {
        if (!self::$hasTsCompiled) {
            exec("tsc");
            self::$hasTsCompiled = true;
        }
    }

    #[ListensTo(PageJSBuildCompleteEvent::class)]
    public function stripOffExportStatements(PageJSBuildCompleteEvent $event) {
        $existingJs = $event->content;
        // Remove all export statements if the line starts with 'export '
        $modifiedJs = preg_replace('/^export\s+.*$/m', '', $existingJs);
        $event->content = $modifiedJs;
    }

}