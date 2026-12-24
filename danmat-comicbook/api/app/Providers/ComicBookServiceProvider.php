<?php

namespace App\Providers;

use App\Repositories\ComicBookRepository;
use App\Interfaces\ComicBook as ComicBookInterface;
use Illuminate\Support\ServiceProvider;

class ComicBookServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        $this->app->bind(ComicBookInterface::class, ComicBookRepository::class);
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        //
    }
}
