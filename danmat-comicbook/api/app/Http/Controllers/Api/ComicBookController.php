<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Responses\ClientErrorResponse;
use App\Http\Responses\ValidResponse;
use App\Models\ComicBook;
use App\Interfaces\ComicBook as ComicBookInterface;
use Illuminate\Http\Request;
use Illuminate\Contracts\Support\Responsable;

class ComicBookController extends Controller
{
    private ComicBookInterface $comicBookRepo;

    /**
     * @param ComicBookInterface $comicBookrepo
     */
    public function __construct(ComicBookInterface $comicBookrepo)
    {
        $this->comicBookRepo = $comicBookrepo;
    }

    /**
     * Get latest active books limited by a parameter
     * 
     * @return \Illuminate\Contracts\Support\Responsable
     */
    public function getLastBooks(Request $request, int $limit = 6): Responsable
    {
        $books = $this->comicBookRepo->getLastBooks($limit);

        return new ValidResponse(
            [   
                'status' => 'success',
                'books' => $books,
            ]
        );
    }

    /**
     * Get all books
     * 
     * @param Request $request
     * @return ValidResponse
     */
    public function getAll(Request $request): Responsable
    {
        $books = $this->comicBookRepo->getAllBooks();

        return new ValidResponse(
            [   
                'status' => 'success',
                'books' => $books,
            ]
        );
    }

    /**
     * Get all books paginate
     * 
     * @param Request $request
     * @param string $page
     * @return \Illuminate\Contracts\Support\Responsable
     */
    public function paginate(Request $request): Responsable
    {
        $perPage = $request->get('per_page') ?
            $request->get('per_page') :
            config('ComicBook.pagination.default');
 
        if ($request->has('page')) {
            $pageNumber = $request->get('page');
        } else {
            return new ClientErrorResponse(
                [
                    'status' => 'failure',
                    'message' => 'wrong or missing parameters'
                ]
            );     
        }

        try {
            $comicBooks = $this->comicBookRepo->paginate($perPage, $pageNumber);

            return new ValidResponse(
                [
                    'status' => 'success',
                    'books' => $comicBooks,
                ]
            );
        } catch (\Exception $exception) {
            return new ClientErrorResponse(
                [
                    'status' => 'error',
                    'message' => $exception->getMessage(),
                ],
                404
            );
        }
    }

    /**
     * get all books by a set of params
     * 
     * @param Request $request
     * @return Responsable
     */
    public function getByParams(Request $request) : Responsable
    {
        if ($request->has('params')) {
            $params = $request->get('params');

            $comicBooks = ComicBook::where()
                ->get();
            
                return new ValidResponse(
                    [
                        'status' => 'ok',
                        'books' => $comicBooks,
                    ]
                );
        } else {
            return new ClientErrorResponse(
                [
                    'status' => 'error',
                    'message' => 'missing params',
                ],
            );
        }
    }

    /**
     * Returns comic books by category
     * 
     * @param Request $request
     * @param string $category
     * @return Reponsable
     */
    public function getByCategory(Request $request, string $category): Responsable
    {
        if (isset($category)) {
            $comicBooks = $this->comicBookRepo->getByCategory($category);

            return new ValidResponse(
                [
                    'status' => 'ok',
                    'books' => $comicBooks,
                ]
                );
        } else {
            return new ClientErrorResponse(
                [
                    'status' => 'error',
                    'message' => 'missing params',
                ],
            );
        }
    }

    /**
     * Search comic books by criteria
     * 
     * @param Request $request
     * @return Reponsable
     */
    public function search(Request $request): Responsable
    {
        $query = $request->query('q'); 

        if(!isset($query) || empty($query)) {
            return new ClientErrorResponse(
                [
                    'status' => 'error',
                    'message' => 'missing params',
                ],
            );
        } else {
            try {
                $comicBooks = $this->comicBookRepo->searchByCriteria($query);
                
                /**
                 * current_page: number,
                    data: bookInterface[],
                    first_page_url: string,
                    from:number,
                    last_page: number,
                    last_page_url: string,
                    links: paginateLinks[],
                    next_page_url: string|null,
                    path: string, 
                    per_page: number,
                    prev_page_url: string|null
                    to: number,
                    total: number,
                 * 
                 */

                return new ValidResponse(
                    [
                        'status' => 'success',
                        'data' => $comicBooks,
                    ]
                );
            } catch(\Exception $exception) {
                return new ClientErrorResponse(
                [
                    'status' => 'error',
                    'message' => $exception->getMessage(),
                ],
                404
            );
            }
        }
    }

    /**
     * Search comic books by Id
     * 
     * @param Request $request
     * @param string $id
     * @return Reponsable
     */
    public function getById(Request $request, string $id): Responsable
    {
        if(!isset($id)) {
            return new ClientErrorResponse(
                [
                    'status' => 'error',
                    'message' => 'missing params',
                ],
            );   
        }

        try {
            $book = $this->comicBookRepo->getById($id);

            return new ValidResponse(
                [
                    'status' => 'success',
                    'data' => $book,
                ]
            );
        } catch (\Exception $exception) {
            return new ClientErrorResponse(
                [
                    'status' => 'error',
                    'message' => $exception->getMessage(),
                ],
                404
            );
        }
    }
}
