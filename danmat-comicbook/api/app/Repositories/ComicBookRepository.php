<?php

namespace App\Repositories;

use App\Interfaces\ComicBook as ComicBookInterface;
use App\Models\ComicBook;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Pagination\LengthAwarePaginator;

class ComicBookRepository implements ComicBookInterface
{
    private ComicBook $comicBook;

    public function __construct(ComicBook $comicBook)
    {
        $this->comicBook = $comicBook;
    }

    /**
     * @inherit doc
     */
    public function getLastBooks(int $limit): Collection
    {
        return ComicBook::latest()
            ->where('status', 1)
            ->take($limit)
            ->get();
    }

    /**
     * @inherit doc
     */
    public function getAllBooks(): Collection
    {
        return $this->comicBook::latest()
            ->where('status', 1)
            ->get();
    }

    /**
     * @inherit doc
     */
    public function paginate(int $perPage, int $pageNumber): Collection
    {
        $comicBooks = ComicBook::paginate($perPage, ['*'], 'page', $pageNumber);
        return $comicBooks->withPath('/books');
    }

    /**
     * @inherit doc
     */
    public function getByCategory(string $category): Collection
    {
        $comicBooks = ComicBook::whereHas(
            'categories', function($q) use($category){
                $q->where('id', (int)$category);
            }
        )->get();

        return $comicBooks;
    }

    /**
     * @inherit doc
     */
    public function getById(string $id, int $status = 1): ComicBook
    {
        $book = ComicBook::where([['id', '=', $id], ['status', $status]])
            ->first();

        return $book;
    }

    /**
     * @inherit doc
     */
    public function searchByCriteria(string $criteria): LengthAwarePaginator
    {
        $criteriaFieldsByName = ['name', 'LIKE', "%{$criteria}%"];
        $criteriaFieldsByDescription = ['description', 'LIKE', "%{$criteria}%"];
        $comicBooks = ComicBook::where([$criteriaFieldsByName])
            ->orWhere([$criteriaFieldsByDescription])
            ->paginate(1);
        return $comicBooks;
    }
}