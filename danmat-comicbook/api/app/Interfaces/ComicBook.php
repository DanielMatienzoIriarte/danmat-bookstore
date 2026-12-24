<?php

namespace App\Interfaces;

use Illuminate\Database\Eloquent\Collection;
use App\Models\ComicBook as ComicBookModel;
use Illuminate\Pagination\LengthAwarePaginator;

interface ComicBook
{
    /**
     * Get all books sorted by creation desc
     * 
     * @return Collection
     */
    public function getAllBooks(): Collection;

    /**
     * Get an specific amount of books sorted by creation desc
     * 
     * @param int $limit
     * @return Collection
     */
    public function getLastBooks(int $limit): Collection;

    /**
     * Get an specific paginated collection of books
     * 
     * @param int $perPage
     * @param int $pageNumber
     * @return Collection
     */
    public function paginate(int $perPage, int $pageNumber): Collection;

    /**
     * Get books by category
     * 
     * @param string $category
     * @return Collection
     */
    public function getByCategory(string $category): Collection;

    /**
     * Finds a Book by id, if status is not defined active will be considered
     * 
     * @param string $id
     * @return ComicBookModel
     */
    public function getById(string $id): ComicBookModel;

    /**
     * Get a collection of books obtained by comparing the book's name with an specific criteria
     */
    public function searchByCriteria(string $criteria): LengthAwarePaginator;
}
