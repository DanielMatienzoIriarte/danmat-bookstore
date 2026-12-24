<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class ComicBook extends Model
{
    protected $fillable = [
        'name',
        'publisher',
        'description',
        'author',
        'format',
        'cover',
        'price',
        'types',
        'categories',
    ];

    protected $guarded = [];

    /**
     * The types a book has
     */
    public function types(): BelongsToMany
    {
        return $this->belongsToMany(Type::class, 'comic_books_types', 'comic_book_id', 'type_id');
    }

    /**
     * The categories a book has
     */
    public function categories(): BelongsToMany
    {
        return $this->belongsToMany(Category::class, 'comic_books_categories', 'comic_book_id', 'category_id');
    }
}
